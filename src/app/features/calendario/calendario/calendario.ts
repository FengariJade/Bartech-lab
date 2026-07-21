import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { CalendarioService } from '../../../core/services/calendario-service';
import { PostulacionesService } from '../../../core/services/postulacion-service';
import { CanalRecordatorio } from '../../../shared/models/recordatorio';

@Component({
  selector: 'app-calendario',
  standalone: true,
  imports: [PageHeader, EmptyState, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './calendario.html'
})
export class Calendario {
  readonly service = inject(CalendarioService);
  readonly postulacionesService = inject(PostulacionesService);

  readonly vista = signal<'mes' | 'semana'>('mes');
  readonly cursor = signal(new Date());
  readonly diaSeleccionado = signal<string | null>(null);
  readonly canales: CanalRecordatorio[] = ['email', 'in-app', 'push'];

  readonly mostrarFormRecordatorio = signal(false);
  readonly postulacionSel = signal('');
  readonly fechaSel = signal('');
  readonly notaSel = signal('');
  readonly canalSel = signal<CanalRecordatorio>('in-app');

  readonly nombreMes = computed(() =>
    this.cursor().toLocaleDateString('es-PE', { month: 'long', year: 'numeric' }));

  readonly diasDelMes = computed(() => {
    const ref = this.cursor();
    const year = ref.getFullYear(), month = ref.getMonth();
    const primerDia = new Date(year, month, 1);
    const inicioGrid = new Date(primerDia);
    inicioGrid.setDate(1 - ((primerDia.getDay() + 6) % 7));

    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(inicioGrid);
      d.setDate(inicioGrid.getDate() + i);
      const iso = d.toISOString().slice(0, 10);
      return {
        fecha: d, iso,
        enMes: d.getMonth() === month,
        esHoy: iso === new Date().toISOString().slice(0, 10),
        eventos: this.service.eventosDelDia(iso)
      };
    });
  });

  readonly diasSemana = computed(() => {
    const ref = this.cursor();
    const inicio = new Date(ref);
    inicio.setDate(ref.getDate() - ((ref.getDay() + 6) % 7));
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(inicio);
      d.setDate(inicio.getDate() + i);
      const iso = d.toISOString().slice(0, 10);
      return {
        fecha: d, iso,
        esHoy: iso === new Date().toISOString().slice(0, 10),
        eventos: this.service.eventosDelDia(iso)
      };
    });
  });

  readonly rangoSemana = computed(() => {
    const dias = this.diasSemana();
    const opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
    return `${dias[0].fecha.toLocaleDateString('es-PE', opts)} – ${dias[6].fecha.toLocaleDateString('es-PE', { ...opts, year: 'numeric' })}`;
  });

  readonly proximosEventos = computed(() => this.service.eventosProximos(8));

  cambiarMes(delta: number): void {
    const d = new Date(this.cursor());
    d.setMonth(d.getMonth() + delta);
    this.cursor.set(d);
  }

  cambiarSemana(delta: number): void {
    const d = new Date(this.cursor());
    d.setDate(d.getDate() + delta * 7);
    this.cursor.set(d);
  }

  seleccionarDia(iso: string): void {
    this.diaSeleccionado.set(iso === this.diaSeleccionado() ? null : iso);
  }

  abrirFormRecordatorio(iso?: string): void {
    this.fechaSel.set(iso ?? this.diaSeleccionado() ?? new Date().toISOString().slice(0, 10));
    this.postulacionSel.set(this.postulacionesService.postulaciones()[0]?.id ?? '');
    this.notaSel.set('');
    this.canalSel.set('in-app');
    this.mostrarFormRecordatorio.set(true);
  }

  guardarRecordatorio(): void {
    if (!this.postulacionSel() || !this.fechaSel() || !this.notaSel().trim()) return;
    this.service.crearRecordatorio(this.postulacionSel(), this.fechaSel(), this.notaSel(), this.canalSel());
    this.mostrarFormRecordatorio.set(false);
  }

  eliminarRecordatorio(id: string): void {
    this.service.eliminarRecordatorio(id);
  }
}