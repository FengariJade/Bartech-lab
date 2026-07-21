export type EstadoPostulacion =
  | 'por-postular'
  | 'en-preparacion'
  | 'postulado'
  | 'adjudicado'
  | 'no-adjudicado';

export interface ChecklistItem {
  id: string;
  texto: string;
  completado: boolean;
}

export interface Comentario {
  id: string;
  autor: string;
  texto: string;
  fecha: string;
}

export interface Postulacion {
  id: string;
  licitacionId: string;
  titulo: string;
  entidad: string;
  montoEstimado: number;
  moneda: 'PEN' | 'CLP';
  fechaCierre: string;
  estado: EstadoPostulacion;
  responsable: string | null;
  checklist: ChecklistItem[];
  comentarios: Comentario[];
  creadaEn: string;
  siguiendo?: boolean;
}

export const ESTADOS_POSTULACION: { id: EstadoPostulacion; label: string }[] = [
  { id: 'por-postular', label: 'Por postular' },
  { id: 'en-preparacion', label: 'En preparación' },
  { id: 'postulado', label: 'Postulado' },
  { id: 'adjudicado', label: 'Adjudicado' },
  { id: 'no-adjudicado', label: 'No adjudicado' }
];
