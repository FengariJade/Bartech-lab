export type TipoFuente = 'oficial' | 'personalizada';
export type PortalOficial = 'Mercado Público' | 'SEACE' | 'Colombia Compra Eficiente';
export type FrecuenciaExtraccion = 'Cada 6h' | 'Cada 12h' | 'Diaria' | 'Semanal';
export type EstadoExtraccion = 'exito' | 'error';

export interface ExtraccionLog {
  id: string;
  fecha: string;
  estado: EstadoExtraccion;
  documentosObtenidos: number;
  detalle?: string;
}

export interface Fuente {
  id: string;
  tipo: TipoFuente;
  nombre: string;
  portal?: PortalOficial;
  url?: string;
  reglasExtraccion?: string;
  frecuencia: FrecuenciaExtraccion;
  activa: boolean;
  historial: ExtraccionLog[];
}