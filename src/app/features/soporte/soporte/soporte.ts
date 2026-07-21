import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { SoporteService } from '../../../core/services/soporte-service';
import { CATEGORIAS_TICKET, CategoriaTicket } from '../../../shared/models/ticket-soporte';

type TabSoporte = 'faq' | 'ticket' | 'chat';

@Component({
  selector: 'app-soporte',
  standalone: true,
  imports: [FormsModule, PageHeader, EmptyState],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './soporte.html'
})
export class Soporte {
  readonly service = inject(SoporteService);
  readonly categorias = CATEGORIAS_TICKET;

  readonly tab = signal<TabSoporte>('faq');

  // FAQ
  readonly busquedaFaq = signal('');
  readonly faqAbierta = signal<string | null>(null);

  readonly faqsFiltradas = computed(() => {
    const q = this.busquedaFaq().toLowerCase().trim();
    if (!q) return this.service.faqs();
    return this.service.faqs().filter(f =>
      f.pregunta.toLowerCase().includes(q) || f.respuesta.toLowerCase().includes(q));
  });

  toggleFaq(id: string): void {
    this.faqAbierta.set(this.faqAbierta() === id ? null : id);
  }

  // Ticket
  readonly asuntoTicket = signal('');
  readonly categoriaTicket = signal<CategoriaTicket>('tecnico');
  readonly descripcionTicket = signal('');

  crearTicket(): void {
    this.service.crearTicket(this.asuntoTicket(), this.categoriaTicket(), this.descripcionTicket());
    this.asuntoTicket.set('');
    this.descripcionTicket.set('');
  }

  categoriaLabel(id: CategoriaTicket): string {
    return this.categorias.find(c => c.id === id)?.label ?? id;
  }

  // Chat en vivo
  readonly mensajeChat = signal('');

  enviarMensaje(): void {
    this.service.enviarMensajeChat(this.mensajeChat());
    this.mensajeChat.set('');
  }
}