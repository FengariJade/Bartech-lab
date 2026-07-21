import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { EquipoService } from '../../../core/services/equipo-service';
import { ROLES_EQUIPO, RolEquipo } from '../../../shared/models/miembro-equipo';

@Component({
  selector: 'app-equipo',
  standalone: true,
  imports: [PageHeader, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './equipo.html'
})
export class Equipo {
  readonly service = inject(EquipoService);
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
    this.service.invitar(this.nombreInvitado(), this.emailInvitado(), this.rolInvitado());
    this.mostrarInvitar.set(false);
  }

  rolLabel(rol: RolEquipo): string {
    return this.roles.find(r => r.id === rol)?.label ?? rol;
  }

  rolDescripcion(rol: RolEquipo): string {
    return this.roles.find(r => r.id === rol)?.descripcion ?? '';
  }
}