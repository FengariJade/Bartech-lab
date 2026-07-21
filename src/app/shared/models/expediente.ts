export type OrigenDocumento = 'repositorio' | 'subido' | 'generado-lia';

export interface DocumentoRequerido {
  id: string;
  nombre: string;
  disponible: boolean;
  origen: OrigenDocumento | null;
  documentoId?: string;
}

export interface Expediente {
  id: string;
  postulacionId: string;
  licitacionId: string;
  titulo: string;
  entidad: string;
  documentosRequeridos: DocumentoRequerido[];
  exportado: boolean;
  creadoEn: string;
}