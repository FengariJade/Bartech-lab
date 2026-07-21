import { Injectable, computed, signal } from '@angular/core';
import { Plan, PlanId, PLANES } from '../../shared/models/plan';
import { Factura } from '../../shared/models/factura';

@Injectable({ providedIn: 'root' })
export class PlanesService {
  readonly planes: Plan[] = PLANES;

  private readonly _planActualId = signal<PlanId>('pro');
  readonly planActualId = this._planActualId.asReadonly();

  readonly planActual = computed(() =>
    this.planes.find(p => p.id === this._planActualId())!);

  private readonly _facturas = signal<Factura[]>([
    { id: 'fac-2026-07', fecha: '2026-07-17', concepto: 'Plan Pro — julio 2026', monto: 129, estado: 'pendiente' },
    { id: 'fac-2026-06', fecha: '2026-06-17', concepto: 'Plan Pro — junio 2026', monto: 129, estado: 'pagada' },
    { id: 'fac-2026-05', fecha: '2026-05-17', concepto: 'Plan Pro — mayo 2026', monto: 129, estado: 'pagada' },
    { id: 'fac-2026-04', fecha: '2026-04-17', concepto: 'Plan Starter — abril 2026', monto: 49, estado: 'pagada' }
  ]);
  readonly facturas = this._facturas.asReadonly();

  readonly usoActual = signal({
    alertasActivas: 8,
    alertasLimite: null as number | null, // null = ilimitado
    miembros: 4,
    miembrosLimite: 10,
    busquedasGuardadas: 12
  });

  cambiarPlan(id: PlanId): void {
    this._planActualId.set(id);
  }

  descargarFactura(id: string): void {
    // Mock: en producción dispararía la descarga real del PDF desde backend.
  }
}