import { Injectable, computed, inject, signal } from '@angular/core';
import { PostulacionesService } from './postulacion-service';
import { CanalRecordatorio, EventoCalendario, Recordatorio } from '../../shared/models/recordatorio';

@Injectable({ providedIn: 'root' })
export class CalendarioService {
  private readonly postulacionesService = inject(PostulacionesService);

  private readonly _recordatorios = signal<Recordatorio[]>([
    { id: 'rec-1', postulacionId: 'post-002', fecha: '2026-07-19', nota: 'Confirmar propuesta económica antes del cierre', canal: 'email', creadoEn: '2026-07-15' }
  ]);
  readonly recordatorios = this._recordatorios.asReadonly();

  /** Combina cierres de postulaciones + recordatorios en un solo listado de eventos */
  readonly eventos = computed<EventoCalendario[]>(() => {
    const cierres = this.postulacionesService.postulaciones().map(p => ({
      id: `cierre-${p.id}`,
      fecha: p.fechaCierre,
      tipo: 'cierre' as const,
      titulo: `Cierre: ${p.titulo}`,
      postulacionId: p.id
    }));
    const recordatorios = this._recordatorios().map(r => ({
      id: r.id,
      fecha: r.fecha,
      tipo: 'recordatorio' as const,
      titulo: r.nota,
      postulacionId: r.postulacionId
    }));
    return [...cierres, ...recordatorios].sort((a, b) => a.fecha.localeCompare(b.fecha));
  });

  eventosDelDia(fechaIso: string): EventoCalendario[] {
    return this.eventos().filter(e => e.fecha === fechaIso);
  }

  eventosProximos(limite = 6): EventoCalendario[] {
    const hoy = new Date().toISOString().slice(0, 10);
    return this.eventos().filter(e => e.fecha >= hoy).slice(0, limite);
  }

  crearRecordatorio(postulacionId: string, fecha: string, nota: string, canal: CanalRecordatorio): void {
    const nuevo: Recordatorio = {
      id: `rec-${Date.now()}`,
      postulacionId, fecha, nota, canal,
      creadoEn: new Date().toISOString().slice(0, 10)
    };
    this._recordatorios.update(list => [...list, nuevo]);
  }

  eliminarRecordatorio(id: string): void {
    this._recordatorios.update(list => list.filter(r => r.id !== id));
  }
}