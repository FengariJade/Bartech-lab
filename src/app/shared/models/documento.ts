export type TipoDocumento = 'pdf' | 'word' | 'excel';

export interface DocumentoRepo {
  id: string;
  nombre: string;
  tipo: TipoDocumento;
  licitacionId: string;
  licitacionTitulo: string;
  fechaExtraccion: string;
  tags: string[];
  expedienteId?: string;
}

export interface ChatMensaje {
  id: string;
  rol: 'user' | 'lia';
  texto: string;
  citaPagina?: number;
}