import { Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import { ThemeService } from '../../../core/services/theme-service';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './theme-toggle.html'
})
export class ThemeToggle {
  open = signal(false);

  constructor(public themeService: ThemeService) {}

  toggleOpen(): void {
    this.open.update(v => !v);
  }

  select(theme: 'light' | 'dark'): void {
    this.themeService.setTheme(theme);
    this.open.set(false);
  }
}