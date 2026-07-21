import { Injectable, signal } from '@angular/core';
import { Fuente, FrecuenciaExtraccion, PortalOficial } from '../../shared/models/fuente';

@Injectable({ providedIn: 'root' })
export class FuentesService {

  private readonly mockData: Fuente[] = [
    {
      id: 'fte-001',
      tipo: 'oficial',
      nombre: 'Mercado Público (Chile)',
      portal: 'Mercado Público',
      frecuencia: 'Cada 12h',
      activa: true,
      historial: [
        { id: 'log-1', fecha: '2026-07-17 06:00', estado: 'exito', documentosObtenidos: 14 },
        { id: 'log-2', fecha: '2026-07-16 18:00', estado: 'exito', documentosObtenidos: 9 },
        { id: 'log-3', fecha: '2026-07-16 06:00', estado: 'error', documentosObtenidos: 0, detalle: 'Timeout al conectar con el portal' }
      ]
    },
    {
      id: 'fte-002',
      tipo: 'oficial',
      nombre: 'SEACE (Perú)',
      portal: 'SEACE',
      frecuencia: 'Diaria',
      activa: true,
      historial: [
        { id: 'log-4', fecha: '2026-07-17 05:00', estado: 'exito', documentosObtenidos: 21 },
        { id: 'log-5', fecha: '2026-07-16 05:00', estado: 'exito', documentosObtenidos: 17 }
      ]
    },
    {
      id: 'fte-003',
      tipo: 'personalizada',
      nombre: 'Portal de compras Municipalidad de Huaura',
      url: 'https://compras.munihuaura.gob.pe/licitaciones',
      reglasExtraccion: 'Extraer filas de la tabla #licitaciones-activas, descargar adjuntos con extensión pdf/doc/xls',
      frecuencia: 'Semanal',
      activa: false,
      historial: [
        { id: 'log-6', fecha: '2026-07-10 09:00', estado: 'exito', documentosObtenidos: 3 }
      ]
    }
  ];

  private readonly _fuentes = signal<Fuente[]>(this.mockData);
  readonly fuentes = this._fuentes.asReadonly();

  getById(id: string): Fuente | undefined {
    return this._fuentes().find(f => f.id === id);
  }

  agregarOficial(portal: PortalOficial, frecuencia: FrecuenciaExtraccion): void {
    const nueva: Fuente = {
      id: `fte-${Date.now()}`,
      tipo: 'oficial',
      nombre: portal,
      portal,
      frecuencia,
      activa: true,
      historial: []
    };
    this._fuentes.update(list => [nueva, ...list]);
  }

  agregarPersonalizada(nombre: string, url: string, reglas: string, frecuencia: FrecuenciaExtraccion): void {
    const nueva: Fuente = {
      id: `fte-${Date.now()}`,
      tipo: 'personalizada',
      nombre,
      url,
      reglasExtraccion: reglas,
      frecuencia,
      activa: true,
      historial: []
    };
    this._fuentes.update(list => [nueva, ...list]);
  }

  toggleActiva(id: string): void {
    this._fuentes.update(list => list.map(f => f.id === id ? { ...f, activa: !f.activa } : f));
  }

  /** Mock: simula una corrida manual de extracción y agrega un log. */
  ejecutarExtraccion(id: string): void {
    const nuevoLog = {
      id: `log-${Date.now()}`,
      fecha: new Date().toISOString().slice(0, 16).replace('T', ' '),
      estado: 'exito' as const,
      documentosObtenidos: Math.floor(Math.random() * 12) + 1
    };
    this._fuentes.update(list =>
      list.map(f => f.id === id ? { ...f, historial: [nuevoLog, ...f.historial] } : f)
    );
  }

  eliminar(id: string): void {
    this._fuentes.update(list => list.filter(f => f.id !== id));
  }
}