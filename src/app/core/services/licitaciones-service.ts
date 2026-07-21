import { Injectable, signal } from '@angular/core';
import { Licitacion } from '../../shared/models/licitacion';

@Injectable({ providedIn: 'root' })
export class LicitacionesService {
  private readonly mockData: Licitacion[] = [
    {
      id: 'lic-001',
      titulo: 'Adquisición de equipos de cómputo para sede central',
      entidad: 'Municipalidad Provincial de Huaura',
      tipoProceso: 'Licitación Pública',
      rubro: 'Tecnología',
      montoEstimado: 185000,
      moneda: 'PEN',
      pais: 'Perú',
      region: 'Lima',
      fechaPublicacion: '2026-07-01',
      fechaCierre: '2026-07-22',
      estado: 'abierta',
      descripcion: 'Se requiere la adquisición de 120 equipos de cómputo de escritorio y 40 laptops para renovar el parque tecnológico de la sede central, incluyendo garantía extendida y soporte técnico por 24 meses.',
      documentos: [
        { nombre: 'Bases integradas.pdf', tipo: 'pdf' },
        { nombre: 'Anexo técnico.docx', tipo: 'word' },
        { nombre: 'Cronograma.xlsx', tipo: 'excel' }
      ]
    },
    {
      id: 'lic-002',
      titulo: 'Servicio de mantenimiento de flota vehicular',
      entidad: 'EsSalud - Red Asistencial Lima',
      tipoProceso: 'Compra Ágil',
      rubro: 'Servicios generales',
      montoEstimado: 62000,
      moneda: 'PEN',
      pais: 'Perú',
      region: 'Lima',
      fechaPublicacion: '2026-07-05',
      fechaCierre: '2026-07-18',
      estado: 'por-cerrar',
      descripcion: 'Contratación de servicio integral de mantenimiento preventivo y correctivo para una flota de 25 ambulancias y vehículos administrativos.',
      documentos: [{ nombre: 'Términos de referencia.pdf', tipo: 'pdf' }]
    },
    {
      id: 'lic-003',
      titulo: 'Suministro de mobiliario escolar',
      entidad: 'UGEL 09 Huaura',
      tipoProceso: 'Convenio Marco',
      rubro: 'Educación',
      montoEstimado: 94500,
      moneda: 'PEN',
      pais: 'Perú',
      region: 'Lima',
      fechaPublicacion: '2026-06-28',
      fechaCierre: '2026-07-14',
      estado: 'por-cerrar',
      descripcion: 'Adquisición de carpetas unipersonales y mobiliario para 8 instituciones educativas de la provincia.',
      documentos: [
        { nombre: 'Ficha técnica.pdf', tipo: 'pdf' },
        { nombre: 'Padrón de instituciones.xlsx', tipo: 'excel' }
      ]
    },
    {
      id: 'lic-004',
      titulo: 'Consultoría para auditoría financiera anual',
      entidad: 'Gobierno Regional de Lima',
      tipoProceso: 'Licitación Pública',
      rubro: 'Consultoría',
      montoEstimado: 210000,
      moneda: 'PEN',
      pais: 'Perú',
      region: 'Lima',
      fechaPublicacion: '2026-06-10',
      fechaCierre: '2026-06-30',
      estado: 'cerrada',
      descripcion: 'Servicio de auditoría financiera y de cumplimiento sobre los estados financieros del ejercicio 2025.',
      documentos: [{ nombre: 'Bases integradas.pdf', tipo: 'pdf' }]
    },
    {
      id: 'lic-005',
      titulo: 'Suministro de insumos de limpieza y bioseguridad',
      entidad: 'Municipalidad Distrital de Hualmay',
      tipoProceso: 'Cotización',
      rubro: 'Salud',
      montoEstimado: 18500,
      moneda: 'PEN',
      pais: 'Perú',
      region: 'Lima',
      fechaPublicacion: '2026-07-10',
      fechaCierre: '2026-07-25',
      estado: 'abierta',
      descripcion: 'Adquisición de insumos de limpieza, desinfección y elementos de bioseguridad para locales municipales.',
      documentos: [{ nombre: 'Especificaciones técnicas.pdf', tipo: 'pdf' }]
    },
    {
      id: 'lic-006',
      titulo: 'Construcción de veredas en zona norte',
      entidad: 'Municipalidad de Ñuñoa',
      tipoProceso: 'Licitación Pública',
      rubro: 'Construcción',
      montoEstimado: 145000000,
      moneda: 'CLP',
      pais: 'Chile',
      region: 'Metropolitana',
      fechaPublicacion: '2026-07-03',
      fechaCierre: '2026-08-01',
      estado: 'abierta',
      descripcion: 'Ejecución de obras de veredas, rampas de accesibilidad y señalética en el sector norte de la comuna.',
      documentos: [
        { nombre: 'Bases administrativas.pdf', tipo: 'pdf' },
        { nombre: 'Planos.pdf', tipo: 'pdf' }
      ]
    },
    {
      id: 'lic-007',
      titulo: 'Trato directo — Licencias de software especializado',
      entidad: 'SUNAT',
      tipoProceso: 'Trato Directo',
      rubro: 'Tecnología',
      montoEstimado: 78000,
      moneda: 'PEN',
      pais: 'Perú',
      region: 'Lima',
      fechaPublicacion: '2026-07-08',
      fechaCierre: '2026-07-20',
      estado: 'abierta',
      descripcion: 'Renovación de licencias de software especializado en analítica tributaria bajo la modalidad de proveedor único.',
      documentos: [{ nombre: 'Justificación técnica.docx', tipo: 'word' }]
    },
    {
      id: 'lic-008',
      titulo: 'Suministro de equipos médicos de diagnóstico',
      entidad: 'Servicio de Salud Metropolitano Sur',
      tipoProceso: 'Licitación Pública',
      rubro: 'Salud',
      montoEstimado: 89000000,
      moneda: 'CLP',
      pais: 'Chile',
      region: 'Metropolitana',
      fechaPublicacion: '2026-06-20',
      fechaCierre: '2026-07-05',
      estado: 'cerrada',
      descripcion: 'Adquisición de equipos de diagnóstico por imágenes para el hospital regional.',
      documentos: [
        { nombre: 'Bases técnicas.pdf', tipo: 'pdf' },
        { nombre: 'Anexo garantías.docx', tipo: 'word' }
      ]
    }
  ];

  private readonly _licitaciones = signal<Licitacion[]>(this.mockData);
  readonly licitaciones = this._licitaciones.asReadonly();

  getById(id: string): Licitacion | undefined {
    return this._licitaciones().find(l => l.id === id);
  }

  getSimilares(licitacion: Licitacion): Licitacion[] {
    return this._licitaciones()
      .filter(l => l.id !== licitacion.id && l.entidad === licitacion.entidad)
      .slice(0, 3);
  }

  formatMonto(monto: number, moneda: 'PEN' | 'CLP'): string {
    const symbol = moneda === 'PEN' ? 'S/' : '$';
    return `${symbol} ${monto.toLocaleString('es-PE')}`;
  }
}