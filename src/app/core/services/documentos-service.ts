import { Injectable, computed, signal } from '@angular/core';
import { ChatMensaje, DocumentoRepo, TipoDocumento } from '../../shared/models/documento';
import { LicitacionesService } from './licitaciones-service';

export interface FiltroDocumentos {
  licitacionId?: string;
  tipo?: TipoDocumento | '';
  desde?: string;
  hasta?: string;
}

@Injectable({ providedIn: 'root' })
export class DocumentosService {

  constructor(private licitacionesService: LicitacionesService) {
    const mock = this.generarDesdeLicitaciones();
    this._documentos.set(mock);
  }

  private readonly _documentos = signal<DocumentoRepo[]>([]);
  readonly documentos = this._documentos.asReadonly();

  private readonly _chats = signal<Record<string, ChatMensaje[]>>({});

  private generarDesdeLicitaciones(): DocumentoRepo[] {
    const licitaciones = this.licitacionesService.licitaciones();
    const docs: DocumentoRepo[] = [];
    let i = 1;
    for (const lic of licitaciones) {
      for (const d of lic.documentos) {
        docs.push({
          id: `doc-${String(i).padStart(3, '0')}`,
          nombre: d.nombre,
          tipo: d.tipo,
          licitacionId: lic.id,
          licitacionTitulo: lic.titulo,
          fechaExtraccion: lic.fechaPublicacion,
          tags: [lic.rubro]
        });
        i++;
      }
    }
    return docs;
  }

  getById(id: string): DocumentoRepo | undefined {
    return this._documentos().find(d => d.id === id);
  }

  filtrar(filtro: FiltroDocumentos): DocumentoRepo[] {
    return this._documentos().filter(d => {
      if (filtro.licitacionId && d.licitacionId !== filtro.licitacionId) return false;
      if (filtro.tipo && d.tipo !== filtro.tipo) return false;
      if (filtro.desde && d.fechaExtraccion < filtro.desde) return false;
      if (filtro.hasta && d.fechaExtraccion > filtro.hasta) return false;
      return true;
    });
  }

  etiquetar(docId: string, expedienteId: string): void {
    this._documentos.update(list =>
      list.map(d => d.id === docId ? { ...d, expedienteId } : d)
    );
  }

  chatDe(docId: string): ChatMensaje[] {
    return this._chats()[docId] ?? [];
  }

  preguntarADocumento(docId: string, pregunta: string): void {
    if (!pregunta.trim()) return;
    const doc = this.getById(docId);
    const userMsg: ChatMensaje = { id: `m-${Date.now()}`, rol: 'user', texto: pregunta.trim() };
    const paginaMock = Math.floor(Math.random() * 8) + 2;
    const liaMsg: ChatMensaje = {
      id: `m-${Date.now() + 1}`,
      rol: 'lia',
      texto: `Según "${doc?.nombre ?? 'el documento'}", encontré información relevante sobre eso en la sección correspondiente. Te recomiendo revisar el detalle completo en el visor.`,
      citaPagina: paginaMock
    };
    this._chats.update(chats => ({
      ...chats,
      [docId]: [...(chats[docId] ?? []), userMsg, liaMsg]
    }));
  }
}