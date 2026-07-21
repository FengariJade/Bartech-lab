import { Injectable, signal } from '@angular/core';

import { Licitacion } from '../../shared/models/licitacion';
import { ChecklistItem, EstadoPostulacion, Postulacion } from '../../shared/models/postulación';

const CHECKLIST_BASE: Omit<ChecklistItem, 'id' | 'completado'>[] = [
  { texto: 'Revisar bases y anexos técnicos' },
  { texto: 'Reunir documentación legal de la empresa' },
  { texto: 'Preparar propuesta económica' },
  { texto: 'Validar garantías requeridas' },
  { texto: 'Cargar propuesta en la plataforma' }
];

function nuevoChecklist(): ChecklistItem[] {
  return CHECKLIST_BASE.map((item, i) => ({
    id: `chk-${Date.now()}-${i}`,
    texto: item.texto,
    completado: false
  }));
}

@Injectable({ providedIn: 'root' })
export class PostulacionesService {

  readonly responsablesDisponibles: string[] = [
    'Camila Rojas', 'Diego Fuentes', 'Valentina Soto', 'Martín Herrera'
  ];

  private readonly mockData: Postulacion[] = [
    {
      id: 'post-001',
      licitacionId: 'lic-002',
      titulo: 'Servicio de mantenimiento de flota vehicular',
      entidad: 'EsSalud - Red Asistencial Lima',
      montoEstimado: 62000,
      moneda: 'PEN',
      fechaCierre: '2026-07-18',
      estado: 'en-preparacion',
      responsable: 'Camila Rojas',
      checklist: [
        { id: 'c1', texto: 'Revisar bases y anexos técnicos', completado: true },
        { id: 'c2', texto: 'Reunir documentación legal de la empresa', completado: true },
        { id: 'c3', texto: 'Preparar propuesta económica', completado: false },
        { id: 'c4', texto: 'Validar garantías requeridas', completado: false },
        { id: 'c5', texto: 'Cargar propuesta en la plataforma', completado: false }
      ],
      comentarios: [
        { id: 'cm1', autor: 'Camila Rojas', texto: 'Falta cotizar el seguro de flota con el proveedor.', fecha: '2026-07-12' }
      ],
      creadaEn: '2026-07-06'
    },
    {
      id: 'post-002',
      licitacionId: 'lic-007',
      titulo: 'Trato directo — Licencias de software especializado',
      entidad: 'SUNAT',
      montoEstimado: 78000,
      moneda: 'PEN',
      fechaCierre: '2026-07-20',
      estado: 'por-postular',
      responsable: null,
      checklist: nuevoChecklist(),
      comentarios: [],
      creadaEn: '2026-07-09'
    },
    {
      id: 'post-003',
      licitacionId: 'lic-003',
      titulo: 'Suministro de mobiliario escolar',
      entidad: 'UGEL 09 Huaura',
      montoEstimado: 94500,
      moneda: 'PEN',
      fechaCierre: '2026-07-14',
      estado: 'postulado',
      responsable: 'Diego Fuentes',
      checklist: CHECKLIST_BASE.map((item, i) => ({ id: `p3-${i}`, texto: item.texto, completado: true })),
      comentarios: [
        { id: 'cm2', autor: 'Diego Fuentes', texto: 'Propuesta cargada, a la espera de resultado.', fecha: '2026-07-13' }
      ],
      creadaEn: '2026-06-29'
    },
    {
      id: 'post-004',
      licitacionId: 'lic-004',
      titulo: 'Consultoría para auditoría financiera anual',
      entidad: 'Gobierno Regional de Lima',
      montoEstimado: 210000,
      moneda: 'PEN',
      fechaCierre: '2026-06-30',
      estado: 'adjudicado',
      responsable: 'Valentina Soto',
      checklist: CHECKLIST_BASE.map((item, i) => ({ id: `p4-${i}`, texto: item.texto, completado: true })),
      comentarios: [
        { id: 'cm3', autor: 'Valentina Soto', texto: '¡Adjudicado! Iniciar expediente de contrato.', fecha: '2026-07-01' }
      ],
      creadaEn: '2026-06-11'
    }
  ];

  private readonly _postulaciones = signal<Postulacion[]>(this.mockData);
  readonly postulaciones = this._postulaciones.asReadonly();

  getById(id: string): Postulacion | undefined {
    return this._postulaciones().find(p => p.id === id);
  }

  getByEstado(estado: EstadoPostulacion): Postulacion[] {
    return this._postulaciones().filter(p => p.estado === estado);
  }

  /** Crea (o retorna la existente) postulación a partir de una licitación — usado desde "Agregar a seguimiento". */
  crearDesdeLicitacion(licitacion: Licitacion): Postulacion {
    const existente = this._postulaciones().find(p => p.licitacionId === licitacion.id);
    if (existente) return existente;

    const nueva: Postulacion = {
      id: `post-${Date.now()}`,
      licitacionId: licitacion.id,
      titulo: licitacion.titulo,
      entidad: licitacion.entidad,
      montoEstimado: licitacion.montoEstimado,
      moneda: licitacion.moneda,
      fechaCierre: licitacion.fechaCierre,
      estado: 'por-postular',
      responsable: null,
      checklist: nuevoChecklist(),
      comentarios: [],
      creadaEn: new Date().toISOString().slice(0, 10)
    };

    this._postulaciones.update(list => [nueva, ...list]);
    return nueva;
  }

  seguirProceso(licitacion: Licitacion): Postulacion {
    const postulacion = this.crearDesdeLicitacion(licitacion);
    this._postulaciones.update(list => list.map(item => item.id === postulacion.id ? { ...item, siguiendo: true } : item));
    return this.getById(postulacion.id)!;
  }

  moverEstado(id: string, estado: EstadoPostulacion): void {
    this._postulaciones.update(list =>
      list.map(p => p.id === id ? { ...p, estado } : p)
    );
  }

  asignarResponsable(id: string, responsable: string | null): void {
    this._postulaciones.update(list =>
      list.map(p => p.id === id ? { ...p, responsable } : p)
    );
  }

  toggleChecklistItem(postId: string, itemId: string): void {
    this._postulaciones.update(list =>
      list.map(p => p.id !== postId ? p : {
        ...p,
        checklist: p.checklist.map(c => c.id === itemId ? { ...c, completado: !c.completado } : c)
      })
    );
  }

  agregarComentario(postId: string, texto: string, autor = 'Tú'): void {
    if (!texto.trim()) return;
    const comentario = {
      id: `cm-${Date.now()}`,
      autor,
      texto: texto.trim(),
      fecha: new Date().toISOString().slice(0, 10)
    };
    this._postulaciones.update(list =>
      list.map(p => p.id !== postId ? p : { ...p, comentarios: [...p.comentarios, comentario] })
    );
  }

  formatMonto(monto: number, moneda: 'PEN' | 'CLP'): string {
    const symbol = moneda === 'PEN' ? 'S/' : '$';
    return `${symbol} ${monto.toLocaleString('es-PE')}`;
  }

  progresoChecklist(postulacion: Postulacion): number {
    if (postulacion.checklist.length === 0) return 0;
    const done = postulacion.checklist.filter(c => c.completado).length;
    return Math.round((done / postulacion.checklist.length) * 100);
  }
}
