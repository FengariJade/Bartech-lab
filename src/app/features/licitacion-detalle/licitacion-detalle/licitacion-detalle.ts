import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { LicitacionesService } from '../../../core/services/licitaciones-service';
import { PostulacionesService } from '../../../core/services/postulacion-service';


@Component({
  selector: 'app-licitacion-detalle',
  standalone: true,
  imports: [RouterLink, EmptyState, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './licitacion-detalle.html'
})
export class LicitacionDetalle {

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  public readonly licitacionesService = inject(LicitacionesService);
  private readonly postulacionesService = inject(PostulacionesService);

  private readonly id = this.route.snapshot.paramMap.get('id') ?? '';

  readonly licitacion = computed(() => this.licitacionesService.getById(this.id));
  readonly seccion = signal<'resumen' | 'cronograma' | 'items' | 'documentos' | 'analisis'>('resumen');
  readonly documentoAbierto = signal<{ nombre: string; tipo: string } | null>(null);
  readonly preparandoPostulacion = signal(false);
  readonly guardado = signal(false);
  readonly guardadoFlash = signal(false);
  readonly preguntaLia = signal('');
  readonly mensajeLia = signal('');
  readonly detalleCotizacion = signal('');
  readonly montoOferta = signal<number | null>(null);
  readonly fechaVigencia = signal('');
  readonly checklistDocumentos = signal<{ id: string; texto: string; marcado: boolean }[]>([
    { id: 'chk-1', texto: 'Propuesta económica firmada', marcado: false },
    { id: 'chk-2', texto: 'Declaraciones juradas y anexos', marcado: false },
    { id: 'chk-3', texto: 'Sustento técnico de la oferta', marcado: false },
  ]);
  readonly nuevoCheckTexto = signal('');

  readonly similares = computed(() => {
    const lic = this.licitacion();
    return lic ? this.licitacionesService.getSimilares(lic) : [];
  });

  agregarSeguimiento(): void {
    const lic = this.licitacion();
    if (!lic) return;
    const postulacion = this.postulacionesService.crearDesdeLicitacion(lic);
    this.router.navigate(['/app/postulaciones'], { queryParams: { open: postulacion.id } });
  }

  irAPostulacion(): void {
    this.preparandoPostulacion.set(true);
  }

  guardarSeguimiento(): void {
    const lic = this.licitacion();
    if (!lic || this.guardado()) return;
    this.postulacionesService.seguirProceso(lic);
    this.guardado.set(true);
    this.guardadoFlash.set(true);
    setTimeout(() => this.guardadoFlash.set(false), 1200);
  }

  abrirDocumento(nombre: string, tipo: string): void {
    this.documentoAbierto.set({ nombre, tipo });
    this.preguntaLia.set('');
    this.mensajeLia.set('');
  }

  cerrarDocumento(): void {
    this.documentoAbierto.set(null);
    this.preguntaLia.set('');
    this.mensajeLia.set('');
  }

  preguntar(): void { if (!this.preguntaLia().trim()) return; this.mensajeLia.set('He revisado el documento. Te recomiendo validar los requisitos técnicos, los plazos de entrega y la documentación obligatoria antes de presentar tu oferta.'); this.preguntaLia.set(''); }
  guardarPostulacion(): void { const lic = this.licitacion(); if (!lic) return; this.postulacionesService.crearDesdeLicitacion(lic); this.preparandoPostulacion.set(false); this.router.navigate(['/app/postulaciones']); }

  toggleCheckDocumento(id: string): void {
    this.checklistDocumentos.update(items =>
      items.map(item => item.id === id ? { ...item, marcado: !item.marcado } : item)
    );
  }

  agregarCheckDocumento(): void {
    const texto = this.nuevoCheckTexto().trim();
    if (!texto) return;
    const nuevo = { id: 'chk-' + Date.now(), texto, marcado: false };
    this.checklistDocumentos.update(items => [...items, nuevo]);
    this.nuevoCheckTexto.set('');
  }

  eliminarCheckDocumento(id: string): void {
    this.checklistDocumentos.update(items => items.filter(item => item.id !== id));
  }

  irADocumentos(): void {
    this.router.navigate(['/app/documentos']);
  }

  docIcon(tipo: string): string {
    return tipo === 'pdf' ? 'lucide:file-text' 
         : tipo === 'word' ? 'lucide:file-type-2' 
         : 'lucide:file-spreadsheet';
  }
}