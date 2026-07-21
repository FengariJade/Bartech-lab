import { Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, HostListener, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ThemeToggle } from '../../shared/ui/theme-toggle/theme-toggle';
import { AuthService } from '../../core/services/auth-service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [ThemeToggle, RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './topbar.html'
})
export class Topbar {
  private readonly router = inject(Router);
  private readonly elRef = inject(ElementRef<HTMLElement>);
  readonly auth = inject(AuthService);

  readonly menuAbierto = signal(false);

  toggleMenu(): void {
    this.menuAbierto.update(v => !v);
  }

  cerrarSesion(): void {
    this.menuAbierto.set(false);
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.menuAbierto() && !this.elRef.nativeElement.contains(event.target as Node)) {
      this.menuAbierto.set(false);
    }
  }
}