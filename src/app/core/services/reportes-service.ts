import { Injectable, computed, inject } from '@angular/core';
import { LicitacionesService } from './licitaciones-service';

export interface PrecioPorRubro {
  rubro: string;
  cantidad: number;
  promedio: number;
  minimo: number;
  maximo: number;
}

export interface Competidor {
  empresa: string;
  rubroPrincipal: string;
  licitacionesParticipadas: number;
  licitacionesGanadas: number;
  montoTotalGanado: number;
}

@Injectable({ providedIn: 'root' })
export class ReportesService {
  private readonly licitacionesService = inject(LicitacionesService);

  // Mock: en producción vendría de un módulo de adjudicaciones históricas.
  readonly competidores: Competidor[] = [
    { empresa: 'Corporación Andina de Suministros SAC', rubroPrincipal: 'Tecnología', licitacionesParticipadas: 18, licitacionesGanadas: 7, montoTotalGanado: 940000 },
    { empresa: 'Grupo Servicios Integrales del Perú', rubroPrincipal: 'Servicios generales', licitacionesParticipadas: 22, licitacionesGanadas: 11, montoTotalGanado: 610000 },
    { empresa: 'Consultores Asociados Lima', rubroPrincipal: 'Consultoría', licitacionesParticipadas: 9, licitacionesGanadas: 4, montoTotalGanado: 780000 },
    { empresa: 'Mobiliario y Equipamiento Educativo EIRL', rubroPrincipal: 'Educación', licitacionesParticipadas: 14, licitacionesGanadas: 8, montoTotalGanado: 430000 },
    { empresa: 'Bioseguridad Total SAC', rubroPrincipal: 'Salud', licitacionesParticipadas: 11, licitacionesGanadas: 5, montoTotalGanado: 350000 }
  ];

  readonly precioPorRubro = computed<PrecioPorRubro[]>(() => {
    const licitaciones = this.licitacionesService.licitaciones();
    const grupos = new Map<string, number[]>();

    for (const lic of licitaciones) {
      if (lic.moneda !== 'PEN') continue; // simplificación: solo comparamos montos en la misma moneda
      const montos = grupos.get(lic.rubro) ?? [];
      montos.push(lic.montoEstimado);
      grupos.set(lic.rubro, montos);
    }

    return Array.from(grupos.entries()).map(([rubro, montos]) => ({
      rubro,
      cantidad: montos.length,
      promedio: Math.round(montos.reduce((a, b) => a + b, 0) / montos.length),
      minimo: Math.min(...montos),
      maximo: Math.max(...montos)
    })).sort((a, b) => b.promedio - a.promedio);
  });

  readonly rubroMaximo = computed(() => {
    const datos = this.precioPorRubro();
    return datos.length ? Math.max(...datos.map(d => d.promedio)) : 1;
  });
}