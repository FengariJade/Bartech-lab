import { Component, Input, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './empty-state.html'
})
export class EmptyState {
  @Input() icon = 'lucide:inbox';
  @Input() title = 'Aún no hay contenido';
  @Input() description = '';
}