import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { ExpedientesService } from '../../../core/services/expedientes-service';
import { DocumentosService } from '../../../core/services/documentos-service';
import { Expediente } from '../../../shared/models/expediente';

@Component({
  selector: 'app-expedientes',
  standalone: true,
  imports: [PageHeader, EmptyState],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './expedientes.html'
})
export class Expedientes {

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly service = inject(ExpedientesService);
  readonly documentosService = inject(DocumentosService);

  readonly expedientes = this.service.expedientes;

  readonly seleccionadoId = signal<string | null>(null);
  readonly seleccionado = computed(() => {
    const id = this.seleccionadoId();
    return id ? this.service.getById(id) ?? null : null;
  });

  readonly vinculandoItemId = signal<string | null>(null);

  readonly documentosDisponibles = computed(() => {
    const exp = this.seleccionado();
    if (!exp) return [];
    return this.documentosService.filtrar({ licitacionId: exp.licitacionId });
  });

  constructor() {
    const postId = this.route.snapshot.queryParamMap.get('postulacion');
    if (postId) {
      const exp = this.service.getByPostulacionId(postId);
      if (exp) this.seleccionadoId.set(exp.id);
    }
  }

  abrir(id: string): void {
    this.seleccionadoId.set(id);
    this.vinculandoItemId.set(null);
  }

  cerrar(): void {
    this.seleccionadoId.set(null);
    this.vinculandoItemId.set(null);
  }

  abrirSelectorRepositorio(itemId: string): void {
    this.vinculandoItemId.set(this.vinculandoItemId() === itemId ? null : itemId);
  }

  vincular(expedienteId: string, itemId: string, documentoId: string): void {
    this.service.vincularDesdeRepositorio(expedienteId, itemId, documentoId);
    this.vinculandoItemId.set(null);
  }

  subirNuevo(expedienteId: string, itemId: string): void {
    this.service.marcarSubido(expedienteId, itemId);
  }

  generarConLia(expedienteId: string, itemId: string): void {
    this.service.generarConLia(expedienteId, itemId);
  }

  exportar(id: string): void {
    this.service.exportar(id);
  }

  irAPostulacion(postulacionId: string): void {
    this.router.navigate(['/app/postulaciones'], { queryParams: { open: postulacionId } });
  }
}