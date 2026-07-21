import { Injectable, computed, signal } from '@angular/core';
import { DocumentoRequerido, Expediente } from '../../shared/models/expediente';
import { Postulacion } from '../../shared/models/postulación';

@Injectable({ providedIn: 'root' })
export class ExpedientesService {

  private readonly mockData: Expediente[] = [
    {
      id: 'exp-001',
      postulacionId: 'post-001',
      licitacionId: 'lic-002',
      titulo: 'Servicio de mantenimiento de flota vehicular',
      entidad: 'EsSalud - Red Asistencial Lima',
      documentosRequeridos: [
        { id: 'dr1', nombre: 'Revisar bases y anexos técnicos', disponible: true, origen: 'repositorio', documentoId: 'doc-001' },
        { id: 'dr2', nombre: 'Reunir documentación legal de la empresa', disponible: true, origen: 'subido' },
        { id: 'dr3', nombre: 'Preparar propuesta económica', disponible: false, origen: null },
        { id: 'dr4', nombre: 'Validar garantías requeridas', disponible: false, origen: null },
        { id: 'dr5', nombre: 'Cargar propuesta en la plataforma', disponible: false, origen: null }
      ],
      exportado: false,
      creadoEn: '2026-07-06'
    },
    {
      id: 'exp-003',
      postulacionId: 'post-003',
      licitacionId: 'lic-003',
      titulo: 'Suministro de mobiliario escolar',
      entidad: 'UGEL 09 Huaura',
      documentosRequeridos: [
        { id: 'dr6', nombre: 'Revisar bases y anexos técnicos', disponible: true, origen: 'repositorio', documentoId: 'doc-004' },
        { id: 'dr7', nombre: 'Reunir documentación legal de la empresa', disponible: true, origen: 'subido' },
        { id: 'dr8', nombre: 'Preparar propuesta económica', disponible: true, origen: 'generado-lia' },
        { id: 'dr9', nombre: 'Validar garantías requeridas', disponible: true, origen: 'subido' },
        { id: 'dr10', nombre: 'Cargar propuesta en la plataforma', disponible: true, origen: 'subido' }
      ],
      exportado: true,
      creadoEn: '2026-06-29'
    }
  ];

  private readonly _expedientes = signal<Expediente[]>(this.mockData);
  readonly expedientes = this._expedientes.asReadonly();

  getById(id: string): Expediente | undefined {
    return this._expedientes().find(e => e.id === id);
  }

  getByPostulacionId(postulacionId: string): Expediente | undefined {
    return this._expedientes().find(e => e.postulacionId === postulacionId);
  }

  /** Crea un expediente nuevo a partir del checklist de una postulación (o retorna el existente). */
  crearDesdeChecklist(postulacion: Postulacion): Expediente {
    const existente = this.getByPostulacionId(postulacion.id);
    if (existente) return existente;

    const nuevo: Expediente = {
      id: `exp-${Date.now()}`,
      postulacionId: postulacion.id,
      licitacionId: postulacion.licitacionId,
      titulo: postulacion.titulo,
      entidad: postulacion.entidad,
      documentosRequeridos: postulacion.checklist.map((c, i) => ({
        id: `dr-${Date.now()}-${i}`,
        nombre: c.texto,
        disponible: c.completado,
        origen: c.completado ? 'subido' : null
      })),
      exportado: false,
      creadoEn: new Date().toISOString().slice(0, 10)
    };

    this._expedientes.update(list => [nuevo, ...list]);
    return nuevo;
  }

  vincularDesdeRepositorio(expedienteId: string, itemId: string, documentoId: string): void {
    this.actualizarItem(expedienteId, itemId, { disponible: true, origen: 'repositorio', documentoId });
  }

  marcarSubido(expedienteId: string, itemId: string): void {
    this.actualizarItem(expedienteId, itemId, { disponible: true, origen: 'subido' });
  }

  generarConLia(expedienteId: string, itemId: string): void {
    this.actualizarItem(expedienteId, itemId, { disponible: true, origen: 'generado-lia' });
  }

  private actualizarItem(expedienteId: string, itemId: string, cambios: Partial<DocumentoRequerido>): void {
    this._expedientes.update(list =>
      list.map(e => e.id !== expedienteId ? e : {
        ...e,
        documentosRequeridos: e.documentosRequeridos.map(d => d.id === itemId ? { ...d, ...cambios } : d)
      })
    );
  }

  porcentajeCompletitud(expediente: Expediente): number {
    if (expediente.documentosRequeridos.length === 0) return 0;
    const listos = expediente.documentosRequeridos.filter(d => d.disponible).length;
    return Math.round((listos / expediente.documentosRequeridos.length) * 100);
  }

  validarCompletitud(expediente: Expediente): boolean {
    return expediente.documentosRequeridos.every(d => d.disponible);
  }

  exportar(id: string): void {
    this._expedientes.update(list =>
      list.map(e => e.id === id ? { ...e, exportado: true } : e)
    );
  }
}