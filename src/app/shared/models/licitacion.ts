export type TipoProceso = 'Licitación Pública' | 'Compra Ágil' | 'Convenio Marco' | 'Trato Directo' | 'Cotización';
export type EstadoLicitacion = 'abierta' | 'por-cerrar' | 'cerrada';

export interface Documento {
  nombre: string;
  tipo: 'pdf' | 'word' | 'excel';
}

export interface Licitacion {
  id: string;
  titulo: string;
  entidad: string;
  tipoProceso: TipoProceso;
  rubro: string;
  montoEstimado: number;
  moneda: 'PEN' | 'CLP';
  pais: 'Perú' | 'Chile';
  region: string;
  fechaPublicacion: string;
  fechaCierre: string;
  estado: EstadoLicitacion;
  descripcion: string;
  documentos: Documento[];
}