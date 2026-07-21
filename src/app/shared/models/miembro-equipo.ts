export type RolEquipo = 'admin' | 'analista' | 'lectura';
export type EstadoMiembro = 'activo' | 'invitacion-pendiente';

export interface MiembroEquipo {
  id: string;
  nombre: string;
  email: string;
  rol: RolEquipo;
  iniciales: string;
  estado: EstadoMiembro;
  fechaIngreso: string;
}

export const ROLES_EQUIPO: { id: RolEquipo; label: string; descripcion: string }[] = [
  { id: 'admin', label: 'Admin', descripcion: 'Acceso total: equipo, facturación y configuración' },
  { id: 'analista', label: 'Analista', descripcion: 'Gestiona licitaciones, postulaciones y expedientes' },
  { id: 'lectura', label: 'Solo lectura', descripcion: 'Puede ver información pero no editar' }
];