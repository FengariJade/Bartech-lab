export type CanalAlerta = 'email' | 'in-app' | 'push';
export type FrecuenciaAlerta = 'Instantánea' | 'Resumen diario' | 'Resumen semanal';

export interface CriteriosAlerta {
  tipoProceso: string;   // 'todos' o un TipoProceso de licitacion.ts
  rubro: string;         // 'todos' o un rubro
  region: string;        // 'todas' o una región
  montoMinimo: number;
}

export interface NotificacionEnviada {
  id: string;
  fecha: string;
  resumen: string;
}

export interface Alerta {
  id: string;
  nombre: string;
  criterios: CriteriosAlerta;
  canales: CanalAlerta[];
  frecuencia: FrecuenciaAlerta;
  activa: boolean;
  creadaEn: string;
  notificaciones: NotificacionEnviada[];
}