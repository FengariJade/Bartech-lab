import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  icon: string;
  label: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './sidebar.html'
})
export class Sidebar {
  readonly mainNav: NavItem[] = [
    { icon: 'lucide:layout-dashboard', label: 'Dashboard', route: '/app/dashboard' },
    { icon: 'lucide:search', label: 'Licitaciones', route: '/app/busqueda' },
    { icon: 'lucide:briefcase-business', label: 'Mis negocios', route: '/app/mis-negocios' },
    { icon: 'lucide:folder-check', label: 'Expedientes', route: '/app/expedientes' },
    { icon: 'lucide:file-text', label: 'Documentos', route: '/app/documentos' },
    { icon: 'lucide:calendar', label: 'Calendario', route: '/app/calendario' }
  ];

  readonly secondaryNav: NavItem[] = [
    { icon: 'lucide:bell', label: 'Alertas', route: '/app/alertas' },
    { icon: 'lucide:bar-chart-3', label: 'Reportes', route: '/app/reportes' }
  ];

  readonly configNav: NavItem = { icon: 'lucide:settings', label: 'Configuración', route: '/app/configuracion' };
}