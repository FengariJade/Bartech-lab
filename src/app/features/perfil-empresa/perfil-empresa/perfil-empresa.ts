import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { EmpresaService } from '../../../core/services/empresa-service';
import { DatosEmpresa, PreferenciasNotificacion } from '../../../shared/models/empresa';

type TabPerfil = 'datos' | 'notificaciones' | 'seguridad';

@Component({
  selector: 'app-perfil-empresa',
  standalone: true,
  imports: [PageHeader, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './perfil-empresa.html'
})
export class PerfilEmpresa {
  readonly service = inject(EmpresaService);
  readonly tab = signal<TabPerfil>('datos');
  readonly form = signal<DatosEmpresa>({ ...this.service.datos() });
  readonly guardadoOk = signal(false);
  readonly paises: DatosEmpresa['pais'][] = ['Perú', 'Chile'];

  readonly passwordActual = signal('');
  readonly passwordNueva = signal('');
  readonly passwordConfirmar = signal('');
  readonly errorPassword = signal('');
  readonly passwordOk = signal(false);

  actualizarCampo<K extends keyof DatosEmpresa>(campo: K, valor: DatosEmpresa[K]): void {
    this.form.update(f => ({ ...f, [campo]: valor }));
  }

  guardarDatos(): void {
    this.service.actualizarDatos(this.form());
    this.guardadoOk.set(true);
    setTimeout(() => this.guardadoOk.set(false), 2500);
  }

  togglePreferencia(clave: keyof PreferenciasNotificacion): void {
    const actual = this.service.preferencias()[clave];
    this.service.actualizarPreferencia(clave, !actual);
  }

  cambiarPassword(): void {
    this.errorPassword.set('');
    if (this.passwordNueva().length < 8) {
      this.errorPassword.set('La nueva contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (this.passwordNueva() !== this.passwordConfirmar()) {
      this.errorPassword.set('Las contraseñas no coinciden.');
      return;
    }
    this.passwordActual.set('');
    this.passwordNueva.set('');
    this.passwordConfirmar.set('');
    this.passwordOk.set(true);
    setTimeout(() => this.passwordOk.set(false), 2500);
  }
}