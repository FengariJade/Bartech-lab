import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { DocumentosService } from '../../../core/services/documentos-service';
import { LicitacionesService } from '../../../core/services/licitaciones-service';
import { ExpedientesService } from '../../../core/services/expedientes-service';
import { TipoDocumento } from '../../../shared/models/documento';

@Component({
  selector: 'app-documentos',
  standalone: true,
  imports: [FormsModule, PageHeader, EmptyState],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './documentos.html'
})
export class Documentos {
  readonly service = inject(DocumentosService);
  readonly licitacionesService = inject(LicitacionesService);
  readonly expedientesService = inject(ExpedientesService);

  // filtros
  readonly licitacionId = signal<string>('todas');
  readonly tipo = signal<TipoDocumento | ''>('');
  readonly desde = signal<string>('');
  readonly hasta = signal<string>('');

  readonly licitaciones = computed(() => this.licitacionesService.licitaciones());

  readonly resultados = computed(() =>
    this.service.filtrar({
      licitacionId: this.licitacionId() === 'todas' ? undefined : this.licitacionId(),
      tipo: this.tipo() || undefined,
      desde: this.desde() || undefined,
      hasta: this.hasta() || undefined
    })
  );

  // panel / visor
  readonly seleccionadoId = signal<string | null>(null);
  readonly tab = signal<'preview' | 'chat'>('preview');

  readonly seleccionado = computed(() => {
    const id = this.seleccionadoId();
    return id ? this.service.getById(id) ?? null : null;
  });

  readonly mensajes = computed(() => {
    const id = this.seleccionadoId();
    return id ? this.service.chatDe(id) : [];
  });

  readonly expedientesDeLicitacion = computed(() => {
    const doc = this.seleccionado();
    if (!doc) return [];
    return this.expedientesService.expedientes().filter(e => e.licitacionId === doc.licitacionId);
  });

  readonly pregunta = signal('');

  abrir(id: string): void {
    this.seleccionadoId.set(id);
    this.tab.set('preview');
  }

  cerrar(): void {
    this.seleccionadoId.set(null);
    this.pregunta.set('');
  }

  enviarPregunta(): void {
    const id = this.seleccionadoId();
    const texto = this.pregunta().trim();
    if (!id || !texto) return;
    this.service.preguntarADocumento(id, texto);
    this.pregunta.set('');
  }

  vincularAExpediente(docId: string, expedienteId: string): void {
    this.service.etiquetar(docId, expedienteId);
  }

  docIcon(tipo: string): string {
    return tipo === 'pdf' ? 'lucide:file-text'
         : tipo === 'word' ? 'lucide:file-type-2'
         : 'lucide:file-spreadsheet';
  }
}