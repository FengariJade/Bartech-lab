import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { FuentesService } from '../../../core/services/fuentes-service';
import { FrecuenciaExtraccion, PortalOficial } from '../../../shared/models/fuente';

@Component({
  selector: 'app-fuentes',
  standalone: true,
  imports: [FormsModule, PageHeader, EmptyState],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './fuentes.html'
})
export class Fuentes {
  readonly service = inject(FuentesService);

  readonly portalesOficiales: PortalOficial[] = ['Mercado Público', 'SEACE', 'Colombia Compra Eficiente'];
  readonly frecuencias: FrecuenciaExtraccion[] = ['Cada 6h', 'Cada 12h', 'Diaria', 'Semanal'];

  readonly mostrarForm = signal(false);
  readonly tipoNueva = signal<'oficial' | 'personalizada'>('oficial');
  readonly portalSeleccionado = signal<PortalOficial>('Mercado Público');
  readonly nombrePersonalizada = signal('');
  readonly urlPersonalizada = signal('');
  readonly reglasPersonalizada = signal('');
  readonly frecuenciaSeleccionada = signal<FrecuenciaExtraccion>('Diaria');

  readonly historialAbierto = signal<string | null>(null);

  abrirForm(): void {
    this.mostrarForm.set(true);
  }

  cerrarForm(): void {
    this.mostrarForm.set(false);
    this.nombrePersonalizada.set('');
    this.urlPersonalizada.set('');
    this.reglasPersonalizada.set('');
  }

  guardar(): void {
    if (this.tipoNueva() === 'oficial') {
      this.service.agregarOficial(this.portalSeleccionado(), this.frecuenciaSeleccionada());
    } else {
      if (!this.nombrePersonalizada().trim() || !this.urlPersonalizada().trim()) return;
      this.service.agregarPersonalizada(
        this.nombrePersonalizada().trim(),
        this.urlPersonalizada().trim(),
        this.reglasPersonalizada().trim(),
        this.frecuenciaSeleccionada()
      );
    }
    this.cerrarForm();
  }

  toggleHistorial(id: string): void {
    this.historialAbierto.set(this.historialAbierto() === id ? null : id);
  }
}