import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { EstadoLicitacion } from '../../../shared/models/licitacion';
import { LicitacionesService } from '../../../core/services/licitaciones-service';

@Component({
  selector: 'app-busqueda',
  standalone: true,
  imports: [FormsModule, PageHeader, EmptyState],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './busqueda.html'
})
export class Busqueda {

  searchTerm = signal('');
  tipoProceso = signal('todos');
  rubro = signal('todos');
  estado = signal('todos');

  readonly tiposProceso = ['Licitación Pública', 'Compra Ágil', 'Convenio Marco', 'Trato Directo', 'Cotización'];
  readonly rubros = ['Tecnología', 'Servicios generales', 'Educación', 'Consultoría', 'Salud', 'Construcción'];

  public readonly licitacionesService = inject(LicitacionesService);
  private readonly todas = this.licitacionesService.licitaciones;

  readonly resultados = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    const tipo = this.tipoProceso();
    const rubro = this.rubro();
    const estado = this.estado();

    return this.todas().filter(l => {
      const matchTerm = !term || 
                        l.titulo.toLowerCase().includes(term) || 
                        l.entidad.toLowerCase().includes(term);
      const matchTipo = tipo === 'todos' || l.tipoProceso === tipo;
      const matchRubro = rubro === 'todos' || l.rubro === rubro;
      const matchEstado = estado === 'todos' || l.estado === estado;
      
      return matchTerm && matchTipo && matchRubro && matchEstado;
    });
  });

  private readonly router = inject(Router);

  verDetalle(id: string): void {
    this.router.navigate(['/app/licitacion', id]);
  }

  estadoLabel(estado: EstadoLicitacion): string {
    return estado === 'abierta' ? 'Abierta' 
         : estado === 'por-cerrar' ? 'Por cerrar' 
         : 'Cerrada';
  }
}