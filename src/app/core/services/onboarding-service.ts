import { Injectable, computed, signal } from '@angular/core';
import { DatosEmpresa } from '../../shared/models/empresa';
import { PasoOnboarding } from '../../shared/models/onboarding';

const DATOS_INICIALES: DatosEmpresa = {
  razonSocial: '',
  ruc: '',
  rubro: '',
  pais: 'Perú',
  direccion: '',
  telefono: ''
};

@Injectable({ providedIn: 'root' })
export class OnboardingService {

  private readonly _paso = signal<PasoOnboarding>(1);
  readonly paso = this._paso.asReadonly();

  private readonly _datos = signal<DatosEmpresa>({ ...DATOS_INICIALES });
  readonly datos = this._datos.asReadonly();

  private readonly _completado = signal(false);
  readonly completado = this._completado.asReadonly();

  readonly progreso = computed(() => Math.round((this._paso() / 3) * 100));

  /** Actualiza un campo individual del formulario de datos de empresa. */
  actualizarCampo<K extends keyof DatosEmpresa>(campo: K, valor: DatosEmpresa[K]): void {
    this._datos.update(d => ({ ...d, [campo]: valor }));
  }

  /** Permite precargar datos ya capturados en el registro (razón social, RUC). */
  precargar(datos: Partial<DatosEmpresa>): void {
    this._datos.update(d => ({ ...d, ...datos }));
  }

  siguientePaso(): void {
    this._paso.update(p => (p < 3 ? (p + 1) as PasoOnboarding : p));
  }

  pasoAnterior(): void {
    this._paso.update(p => (p > 1 ? (p - 1) as PasoOnboarding : p));
  }

  irAPaso(paso: PasoOnboarding): void {
    this._paso.set(paso);
  }

  /** Marca el onboarding como completo y devuelve los datos finales para persistir en EmpresaService. */
  finalizarOnboarding(): DatosEmpresa {
    this._completado.set(true);
    return this._datos();
  }

  /** Útil para pruebas/mockups: vuelve el wizard a su estado inicial. */
  reiniciar(): void {
    this._paso.set(1);
    this._datos.set({ ...DATOS_INICIALES });
    this._completado.set(false);
  }
}