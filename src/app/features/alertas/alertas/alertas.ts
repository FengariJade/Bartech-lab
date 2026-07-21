import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { AlertasService } from '../../../core/services/alerta-service';
import { CanalAlerta, FrecuenciaAlerta } from '../../../shared/models/alerta';

@Component({
  selector: 'app-alertas',
  standalone: true,
  imports: [FormsModule, PageHeader, EmptyState],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './alertas.html'
})
export class Alertas {
  readonly service = inject(AlertasService);

  readonly tiposProceso = ['Licitación Pública', 'Compra Ágil', 'Convenio Marco', 'Trato Directo', 'Cotización'];
  readonly rubros = ['Tecnología', 'Servicios generales', 'Educación', 'Consultoría', 'Salud', 'Construcción'];
  readonly regiones = ['todas', 'Lima', 'Santiago', 'Valparaíso', 'Arequipa', 'Biobío'];
  readonly canalesDisponibles: CanalAlerta[] = ['email', 'in-app', 'push'];
  readonly frecuencias: FrecuenciaAlerta[] = ['Instantánea', 'Resumen diario', 'Resumen semanal'];

  readonly mostrarForm = signal(false);
  readonly editandoId = signal<string | null>(null);
  readonly historialAbierto = signal<string | null>(null);

  readonly nombre = signal('');
  readonly tipoProceso = signal('todos');
  readonly rubro = signal('todos');
  readonly region = signal('todas');
  readonly montoMinimo = signal(0);
  readonly canales = signal<CanalAlerta[]>(['email']);
  readonly frecuencia = signal<FrecuenciaAlerta>('Instantánea');

  abrirForm(): void {
    this.resetForm();
    this.mostrarForm.set(true);
  }

  editar(id: string): void {
    const a = this.service.getById(id);
    if (!a) return;
    this.editandoId.set(id);
    this.nombre.set(a.nombre);
    this.tipoProceso.set(a.criterios.tipoProceso);
    this.rubro.set(a.criterios.rubro);
    this.region.set(a.criterios.region);
    this.montoMinimo.set(a.criterios.montoMinimo);
    this.canales.set([...a.canales]);
    this.frecuencia.set(a.frecuencia);
    this.mostrarForm.set(true);
  }

  cerrarForm(): void {
    this.mostrarForm.set(false);
    this.resetForm();
  }

  private resetForm(): void {
    this.editandoId.set(null);
    this.nombre.set('');
    this.tipoProceso.set('todos');
    this.rubro.set('todos');
    this.region.set('todas');
    this.montoMinimo.set(0);
    this.canales.set(['email']);
    this.frecuencia.set('Instantánea');
  }

  toggleCanal(canal: CanalAlerta): void {
    this.canales.update(list =>
      list.includes(canal) ? list.filter(c => c !== canal) : [...list, canal]
    );
  }

  guardar(): void {
    if (!this.nombre().trim() || this.canales().length === 0) return;

    const datos = {
      nombre: this.nombre().trim(),
      criterios: {
        tipoProceso: this.tipoProceso(),
        rubro: this.rubro(),
        region: this.region(),
        montoMinimo: this.montoMinimo()
      },
      canales: this.canales(),
      frecuencia: this.frecuencia()
    };

    const id = this.editandoId();
    if (id) {
      this.service.actualizar(id, datos);
    } else {
      this.service.crear(datos);
    }
    this.cerrarForm();
  }

  toggleHistorial(id: string): void {
    this.historialAbierto.set(this.historialAbierto() === id ? null : id);
  }

  canalIcono(canal: CanalAlerta): string {
    return canal === 'email' ? 'lucide:mail' : canal === 'push' ? 'lucide:smartphone' : 'lucide:layout-grid';
  }

  canalLabel(canal: CanalAlerta): string {
    return canal === 'email' ? 'Email' : canal === 'push' ? 'Push' : 'In-app';
  }

  formatMonto(monto: number): string {
    return monto.toLocaleString('es-PE');
  }
}