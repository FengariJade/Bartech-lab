import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { ReportesService } from '../../../core/services/reportes-service';
import { LicitacionesService } from '../../../core/services/licitaciones-service';
import { CommonModule } from '@angular/common';

type TabReporte = 'precios' | 'competidores' | 'comparador';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule, FormsModule, PageHeader, EmptyState],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './reportes.html'
})
export class Reportes {
  readonly service = inject(ReportesService);
  readonly licitacionesService = inject(LicitacionesService);

  readonly tab = signal<TabReporte>('precios');

  readonly licitaciones = computed(() => this.licitacionesService.licitaciones());

  readonly licAId = signal<string>('');
  readonly licBId = signal<string>('');

  readonly licA = computed(() => this.licitacionesService.getById(this.licAId()));
  readonly licB = computed(() => this.licitacionesService.getById(this.licBId()));

  readonly exportado = signal(false);

  exportar(): void {
    // Mock: en producción generaría el PDF/Excel real desde backend.
    this.exportado.set(true);
    setTimeout(() => this.exportado.set(false), 2000);
  }
}