export type EstadoFactura = 'pagada' | 'pendiente' | 'vencida';

export interface Factura {
  id: string;
  fecha: string;
  concepto: string;
  monto: number;
  estado: EstadoFactura;
}