import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';

import { EmpresaService } from '../../../core/services/empresa-service';
import { DatosEmpresa, PreferenciasNotificacion } from '../../../shared/models/empresa';

import { FuentesService } from '../../../core/services/fuentes-service';
import { FrecuenciaExtraccion, PortalOficial } from '../../../shared/models/fuente';

import { EquipoService } from '../../../core/services/equipo-service';
import { ROLES_EQUIPO, RolEquipo } from '../../../shared/models/miembro-equipo';

type TabConfiguracion = 'empresa' | 'notificaciones' | 'seguridad' | 'fuentes' | 'equipo';

@Component({
  selector: 'app-configuracion',
  standalone: true,
  imports: [PageHeader, EmptyState, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './configuracion.html'
})
export class Configuracion {

  readonly tab = signal<TabConfiguracion>('empresa');

  // ---------- Empresa / Notificaciones / Seguridad ----------
  readonly empresaService = inject(EmpresaService);
  readonly form = signal<DatosEmpresa>({ ...this.empresaService.datos() });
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
    this.empresaService.actualizarDatos(this.form());
    this.guardadoOk.set(true);
    setTimeout(() => this.guardadoOk.set(false), 2500);
  }

  togglePreferencia(clave: keyof PreferenciasNotificacion): void {
    const actual = this.empresaService.preferencias()[clave];
    this.empresaService.actualizarPreferencia(clave, !actual);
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

  // ---------- Fuentes ----------
  readonly fuentesService = inject(FuentesService);

  readonly portalesOficiales: PortalOficial[] = ['Mercado Público', 'SEACE', 'Colombia Compra Eficiente'];
  readonly frecuencias: FrecuenciaExtraccion[] = ['Cada 6h', 'Cada 12h', 'Diaria', 'Semanal'];

  readonly mostrarFormFuente = signal(false);
  readonly tipoNueva = signal<'oficial' | 'personalizada'>('oficial');
  readonly portalSeleccionado = signal<PortalOficial>('Mercado Público');
  readonly nombrePersonalizada = signal('');
  readonly urlPersonalizada = signal('');
  readonly reglasPersonalizada = signal('');
  readonly frecuenciaSeleccionada = signal<FrecuenciaExtraccion>('Diaria');

  readonly historialFuenteAbierto = signal<string | null>(null);

  abrirFormFuente(): void {
    this.mostrarFormFuente.set(true);
  }

  cerrarFormFuente(): void {
    this.mostrarFormFuente.set(false);
    this.nombrePersonalizada.set('');
    this.urlPersonalizada.set('');
    this.reglasPersonalizada.set('');
  }

  guardarFuente(): void {
    if (this.tipoNueva() === 'oficial') {
      this.fuentesService.agregarOficial(this.portalSeleccionado(), this.frecuenciaSeleccionada());
    } else {
      if (!this.nombrePersonalizada().trim() || !this.urlPersonalizada().trim()) return;
      this.fuentesService.agregarPersonalizada(
        this.nombrePersonalizada().trim(),
        this.urlPersonalizada().trim(),
        this.reglasPersonalizada().trim(),
        this.frecuenciaSeleccionada()
      );
    }
    this.cerrarFormFuente();
  }

  toggleHistorialFuente(id: string): void {
    this.historialFuenteAbierto.set(this.historialFuenteAbierto() === id ? null : id);
  }

  // ---------- Equipo ----------
  readonly equipoService = inject(EquipoService);
  readonly roles = ROLES_EQUIPO;

  readonly mostrarInvitar = signal(false);
  readonly nombreInvitado = signal('');
  readonly emailInvitado = signal('');
  readonly rolInvitado = signal<RolEquipo>('analista');

  abrirInvitar(): void {
    this.nombreInvitado.set('');
    this.emailInvitado.set('');
    this.rolInvitado.set('analista');
    this.mostrarInvitar.set(true);
  }

  enviarInvitacion(): void {
    this.equipoService.invitar(this.nombreInvitado(), this.emailInvitado(), this.rolInvitado());
    this.mostrarInvitar.set(false);
  }

  rolLabel(rol: RolEquipo): string {
    return this.roles.find(r => r.id === rol)?.label ?? rol;
  }

  rolDescripcion(rol: RolEquipo): string {
    return this.roles.find(r => r.id === rol)?.descripcion ?? '';
  }
}