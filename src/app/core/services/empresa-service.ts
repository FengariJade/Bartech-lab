import { Injectable, signal } from '@angular/core';
import { DatosEmpresa, PreferenciasNotificacion } from '../../shared/models/empresa';

@Injectable({ providedIn: 'root' })
export class EmpresaService {
  private readonly _datos = signal<DatosEmpresa>({
    razonSocial: 'Bartech Lab SAC',
    ruc: '20601234567',
    rubro: 'Tecnología y servicios TI',
    pais: 'Perú',
    direccion: 'Av. La Marina 2450, San Miguel, Lima',
    telefono: '+51 987 654 321'
  });
  readonly datos = this._datos.asReadonly();

  private readonly _preferencias = signal<PreferenciasNotificacion>({
    emailAlertas: true, emailRecordatorios: true, pushActivo: false, resumenSemanal: true
  });
  readonly preferencias = this._preferencias.asReadonly();

  actualizarDatos(datos: Partial<DatosEmpresa>): void {
    this._datos.update(d => ({ ...d, ...datos }));
  }

  actualizarPreferencia(clave: keyof PreferenciasNotificacion, valor: boolean): void {
    this._preferencias.update(p => ({ ...p, [clave]: valor }));
  }
}