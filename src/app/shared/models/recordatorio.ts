export type CanalRecordatorio = 'email' | 'in-app' | 'push';

export interface Recordatorio {
  id: string;
  postulacionId: string;
  fecha: string;       // ISO yyyy-mm-dd, fecha en que debe recordarse
  nota: string;
  canal: CanalRecordatorio;
  creadoEn: string;
}

export interface EventoCalendario {
  id: string;
  fecha: string;
  tipo: 'cierre' | 'recordatorio';
  titulo: string;
  postulacionId: string;
}