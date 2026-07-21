export interface DatosEmpresa {
  razonSocial: string;
  ruc: string;
  rubro: string;
  pais: 'Perú' | 'Chile';
  direccion: string;
  telefono: string;
}

export interface PreferenciasNotificacion {
  emailAlertas: boolean;
  emailRecordatorios: boolean;
  pushActivo: boolean;
  resumenSemanal: boolean;
}