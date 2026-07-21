import { Injectable, signal } from '@angular/core';
import { Alerta, CanalAlerta, FrecuenciaAlerta, NotificacionEnviada } from '../../shared/models/alerta';

export interface DatosAlerta {
  nombre: string;
  criterios: Alerta['criterios'];
  canales: CanalAlerta[];
  frecuencia: FrecuenciaAlerta;
}

@Injectable({ providedIn: 'root' })
export class AlertasService {

  private readonly mockData: Alerta[] = [
    {
      id: 'alr-001',
      nombre: 'Licitaciones TI sobre S/ 100,000',
      criterios: { tipoProceso: 'todos', rubro: 'Tecnología', region: 'Lima', montoMinimo: 100000 },
      canales: ['email', 'in-app'],
      frecuencia: 'Instantánea',
      activa: true,
      creadaEn: '2026-06-02',
      notificaciones: [
        { id: 'not-1', fecha: '2026-07-16 08:20', resumen: '3 licitaciones nuevas que coinciden con tus criterios' },
        { id: 'not-2', fecha: '2026-07-14 08:15', resumen: '1 licitación nueva que coincide con tus criterios' }
      ]
    },
    {
      id: 'alr-002',
      nombre: 'Convenio marco construcción Chile',
      criterios: { tipoProceso: 'Convenio Marco', rubro: 'Construcción', region: 'Santiago', montoMinimo: 0 },
      canales: ['push'],
      frecuencia: 'Resumen semanal',
      activa: false,
      creadaEn: '2026-05-20',
      notificaciones: [
        { id: 'not-3', fecha: '2026-07-13 09:00', resumen: '2 licitaciones nuevas esta semana' }
      ]
    }
  ];

  private readonly _alertas = signal<Alerta[]>(this.mockData);
  readonly alertas = this._alertas.asReadonly();

  getById(id: string): Alerta | undefined {
    return this._alertas().find(a => a.id === id);
  }

  crear(datos: DatosAlerta): void {
    const nueva: Alerta = {
      id: `alr-${Date.now()}`,
      ...datos,
      activa: true,
      creadaEn: new Date().toISOString().slice(0, 10),
      notificaciones: []
    };
    this._alertas.update(list => [nueva, ...list]);
  }

  actualizar(id: string, datos: DatosAlerta): void {
    this._alertas.update(list => list.map(a => a.id === id ? { ...a, ...datos } : a));
  }

  toggleActiva(id: string): void {
    this._alertas.update(list => list.map(a => a.id === id ? { ...a, activa: !a.activa } : a));
  }

  eliminar(id: string): void {
    this._alertas.update(list => list.filter(a => a.id !== id));
  }

  /** Mock: simula el envío de una notificación de prueba por los canales configurados. */
  enviarPrueba(id: string): void {
    const nueva: NotificacionEnviada = {
      id: `not-${Date.now()}`,
      fecha: new Date().toISOString().slice(0, 16).replace('T', ' '),
      resumen: 'Notificación de prueba enviada correctamente'
    };
    this._alertas.update(list =>
      list.map(a => a.id === id ? { ...a, notificaciones: [nueva, ...a.notificaciones] } : a)
    );
  }
}