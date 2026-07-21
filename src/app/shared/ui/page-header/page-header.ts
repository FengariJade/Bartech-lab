import { Component, Input, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-page-header',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './page-header.html'
})
export class PageHeader {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() icon = 'lucide:layout-dashboard';
}