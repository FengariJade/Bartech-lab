import { Injectable, signal } from '@angular/core';
import { FaqItem } from '../../shared/models/faq-item';
import { TicketSoporte, CategoriaTicket } from '../../shared/models/ticket-soporte';
import { ChatSoporteMensaje } from '../../shared/models/soporte-mensaje';

@Injectable({ providedIn: 'root' })
export class SoporteService {
  private readonly _faqs = signal<FaqItem[]>([
    { id: 'faq-1', categoria: 'Cuenta', pregunta: '¿Cómo invito a un miembro de mi equipo?', respuesta: 'Ve a Equipo → Invitar miembro, ingresa su correo y asígnale un rol. Recibirá un email de invitación.' },
    { id: 'faq-2', categoria: 'Cuenta', pregunta: '¿Puedo cambiar el rubro o país de mi empresa?', respuesta: 'Sí, desde Perfil de empresa → Datos de empresa puedes editar esos campos en cualquier momento.' },
    { id: 'faq-3', categoria: 'Facturación', pregunta: '¿Cómo cambio de plan?', respuesta: 'En Planes y facturación → Comparar planes, elige el plan deseado y confirma el upgrade o downgrade.' },
    { id: 'faq-4', categoria: 'Facturación', pregunta: '¿Dónde descargo mis facturas?', respuesta: 'En Planes y facturación → Historial de facturas encontrarás cada comprobante en PDF.' },
    { id: 'faq-5', categoria: 'Producto', pregunta: '¿Cómo configuro una alerta de licitaciones?', respuesta: 'Desde el Buscador, aplica tus filtros y usa "Guardar búsqueda como alerta", o créala directamente en Alertas.' },
    { id: 'faq-6', categoria: 'Producto', pregunta: '¿Qué es LIA?', respuesta: 'LIA es el asistente de inteligencia artificial de Bartech: responde preguntas sobre licitaciones y documentos citando la fuente.' }
  ]);
  readonly faqs = this._faqs.asReadonly();

  private readonly _tickets = signal<TicketSoporte[]>([
    { id: 'tkt-1', asunto: 'No me llegó el correo de invitación', categoria: 'cuenta', descripcion: 'Invité a un miembro hace 2 días y aún no recibe el correo.', estado: 'en-proceso', fecha: '2026-07-15' },
    { id: 'tkt-2', asunto: 'Factura de junio con monto incorrecto', categoria: 'facturacion', descripcion: 'El monto no coincide con el plan contratado.', estado: 'resuelto', fecha: '2026-07-10' }
  ]);
  readonly tickets = this._tickets.asReadonly();

  private readonly _chat = signal<ChatSoporteMensaje[]>([]);
  readonly chat = this._chat.asReadonly();

  crearTicket(asunto: string, categoria: CategoriaTicket, descripcion: string): void {
    if (!asunto.trim() || !descripcion.trim()) return;
    const nuevo: TicketSoporte = {
      id: `tkt-${Date.now()}`,
      asunto: asunto.trim(),
      categoria,
      descripcion: descripcion.trim(),
      estado: 'abierto',
      fecha: new Date().toISOString().slice(0, 10)
    };
    this._tickets.update(list => [nuevo, ...list]);
  }

  enviarMensajeChat(texto: string): void {
    if (!texto.trim()) return;
    const hora = new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
    this._chat.update(list => [...list, { id: `msg-${Date.now()}`, rol: 'user', texto: texto.trim(), hora }]);

    // Mock: respuesta automática, en producción sería vía websocket/backend real.
    setTimeout(() => {
      const horaResp = new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
      this._chat.update(list => [...list, {
        id: `msg-${Date.now()}`,
        rol: 'agente',
        texto: 'Gracias por tu mensaje, un agente de soporte te responderá en breve.',
        hora: horaResp
      }]);
    }, 900);
  }
}