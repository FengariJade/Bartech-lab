export type EstadoTicket = 'abierto' | 'en-proceso' | 'resuelto';
export type CategoriaTicket = 'cuenta' | 'facturacion' | 'tecnico' | 'otro';

export interface TicketSoporte {
  id: string;
  asunto: string;
  categoria: CategoriaTicket;
  descripcion: string;
  estado: EstadoTicket;
  fecha: string;
}

export const CATEGORIAS_TICKET: { id: CategoriaTicket; label: string }[] = [
  { id: 'cuenta', label: 'Cuenta y acceso' },
  { id: 'facturacion', label: 'Facturación' },
  { id: 'tecnico', label: 'Problema técnico' },
  { id: 'otro', label: 'Otro' }
];