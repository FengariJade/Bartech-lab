import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, signal } from '@angular/core';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { PlanesService } from '../../../core/services/planes-service';
import { Plan, PlanId } from '../../../shared/models/plan';

type TabPlanes = 'actual' | 'comparar' | 'facturas';

@Component({
  selector: 'app-planes-facturacion',
  standalone: true,
  imports: [PageHeader],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './planes-facturacion.html'
})
export class PlanesFacturacion {
  readonly service = inject(PlanesService);

  readonly tab = signal<TabPlanes>('actual');

  cambiarPlan(id: PlanId): void {
    if (id === this.service.planActual().id) return;
    this.service.cambiarPlan(id);
    this.tab.set('actual');
  }

  formatPrecio(precio: number | null): string {
    if (precio === null) return 'Personalizado';
    return precio === 0 ? 'Gratis' : `$${precio}/mes`;
  }

  botonPlanLabel(p: Plan): string {
    const actual = this.service.planActual();
    if (p.precioMensual === null || actual.precioMensual === null) return 'Cambiar a este plan';
    return p.precioMensual > actual.precioMensual ? 'Upgrade' : 'Downgrade';
  }
}