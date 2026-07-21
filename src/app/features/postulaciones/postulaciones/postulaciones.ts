import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';

import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { PostulacionesService } from '../../../core/services/postulacion-service';
import { ExpedientesService } from '../../../core/services/expedientes-service';
import { EstadoPostulacion, ESTADOS_POSTULACION, Postulacion } from '../../../shared/models/postulación';


@Component({
  selector: 'app-postulaciones',
  standalone: true,
  imports: [PageHeader, DragDropModule, FormsModule, RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './postulaciones.html'
})
export class Postulaciones {

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  public readonly service = inject(PostulacionesService);
  public readonly expedientesService = inject(ExpedientesService);

  readonly estados = ESTADOS_POSTULACION;
  readonly esMisNegocios = this.route.snapshot.routeConfig?.path === 'mis-negocios';
  readonly pestana = signal<'negocios' | 'postulaciones'>('negocios');

  readonly columnIds = this.estados.map(e => e.id);
  readonly negocios = computed(() => this.service.postulaciones().filter(p => p.siguiendo));

  readonly columnas = computed(() => {
    const todas = this.service.postulaciones().filter(p => !this.esMisNegocios || p.siguiendo);
    const map = new Map<EstadoPostulacion, Postulacion[]>();
    for (const e of this.estados) map.set(e.id, []);
    for (const p of todas) map.get(p.estado)?.push(p);
    return map;
  });

  readonly seleccionadaId = signal<string | null>(null);
  readonly seleccionada = computed(() => {
    const id = this.seleccionadaId();
    return id ? this.service.getById(id) ?? null : null;
  });

  readonly nuevoComentario = signal('');

  constructor() {
    const openId = this.route.snapshot.queryParamMap.get('open');
    if (openId) this.seleccionadaId.set(openId);
  }

  drop(event: CdkDragDrop<Postulacion[]>, destino: EstadoPostulacion): void {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
      return;
    }
    const postulacion = event.previousContainer.data[event.previousIndex];
    this.service.moverEstado(postulacion.id, destino);
  }

  abrirFicha(id: string): void {
    this.seleccionadaId.set(id);
    this.nuevoComentario.set('');
  }

  cerrarFicha(): void {
    this.seleccionadaId.set(null);
    this.router.navigate([], { relativeTo: this.route, queryParams: {} });
  }

  cambiarEstado(id: string, estado: EstadoPostulacion): void {
    this.service.moverEstado(id, estado);
  }

  onResponsableChange(id: string, value: string): void {
    this.service.asignarResponsable(id, value || null);
  }

  toggleItem(postId: string, itemId: string): void {
    this.service.toggleChecklistItem(postId, itemId);
  }

  enviarComentario(postId: string): void {
    const texto = this.nuevoComentario();
    if (!texto.trim()) return;
    this.service.agregarComentario(postId, texto);
    this.nuevoComentario.set('');
  }

  abrirExpediente(): void {
    const post = this.seleccionada();
    if (!post) {
      this.router.navigate(['/app/expedientes']);
      return;
    }
    this.expedientesService.crearDesdeChecklist(post);
    this.router.navigate(['/app/expedientes'], { queryParams: { postulacion: post.id } });
  }

  estadoLabel(estado: EstadoPostulacion): string {
    return this.estados.find(e => e.id === estado)?.label ?? estado;
  }
}