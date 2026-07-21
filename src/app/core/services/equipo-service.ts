import { Injectable, computed, signal } from '@angular/core';
import { MiembroEquipo, RolEquipo } from '../../shared/models/miembro-equipo';

function iniciales(nombre: string): string {
  return nombre.split(' ').filter(Boolean).slice(0, 2).map(p => p[0]!.toUpperCase()).join('');
}

@Injectable({ providedIn: 'root' })
export class EquipoService {
  private readonly _miembros = signal<MiembroEquipo[]>([
    { id: 'mem-1', nombre: 'María Jara', email: 'maria.jara@bartechlab.com', rol: 'admin', iniciales: 'MJ', estado: 'activo', fechaIngreso: '2026-05-02' },
    { id: 'mem-2', nombre: 'Camila Rojas', email: 'camila.rojas@bartechlab.com', rol: 'analista', iniciales: 'CR', estado: 'activo', fechaIngreso: '2026-05-14' },
    { id: 'mem-3', nombre: 'Diego Fuentes', email: 'diego.fuentes@bartechlab.com', rol: 'analista', iniciales: 'DF', estado: 'activo', fechaIngreso: '2026-06-01' },
    { id: 'mem-4', nombre: 'Valentina Soto', email: 'valentina.soto@bartechlab.com', rol: 'lectura', iniciales: 'VS', estado: 'invitacion-pendiente', fechaIngreso: '2026-07-10' }
  ]);
  readonly miembros = this._miembros.asReadonly();

  /** Nombres de miembros activos — usado para asignar responsable a una postulación */
  readonly responsablesDisponibles = computed(() =>
    this._miembros().filter(m => m.estado === 'activo').map(m => m.nombre));

  invitar(nombre: string, email: string, rol: RolEquipo): void {
    if (!nombre.trim() || !email.trim()) return;
    const nuevo: MiembroEquipo = {
      id: `mem-${Date.now()}`,
      nombre: nombre.trim(),
      email: email.trim(),
      rol,
      iniciales: iniciales(nombre),
      estado: 'invitacion-pendiente',
      fechaIngreso: new Date().toISOString().slice(0, 10)
    };
    this._miembros.update(list => [...list, nuevo]);
  }

  cambiarRol(id: string, rol: RolEquipo): void {
    this._miembros.update(list => list.map(m => m.id === id ? { ...m, rol } : m));
  }

  reenviarInvitacion(id: string): void {
    // mock: sin backend, solo confirma visualmente que se reenvió
  }

  eliminarMiembro(id: string): void {
    this._miembros.update(list => list.filter(m => m.id !== id));
  }
}