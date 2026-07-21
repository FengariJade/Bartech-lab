import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';

interface StatCard {
  icon: string;
  value: string;
  label: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [PageHeader, EmptyState],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './dashboard.html'
})
export class Dashboard {
  readonly stats: StatCard[] = [
    { icon: 'lucide:sparkles', value: '18', label: 'Licitaciones nuevas hoy' },
    { icon: 'lucide:kanban', value: '7', label: 'Postulaciones activas' },
    { icon: 'lucide:clock', value: '3', label: 'Cierran esta semana' },
    { icon: 'lucide:trophy', value: '62%', label: 'Tasa de adjudicación' }
  ];
}