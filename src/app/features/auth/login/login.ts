import { Component, ElementRef, AfterViewInit, ViewChild, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import gsap from 'gsap';
import { GradientBg } from '../../../shared/ui/gradient-bg/gradient-bg';
import { ThemeToggle } from '../../../shared/ui/theme-toggle/theme-toggle';
import { AuthService } from '../../../core/services/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, GradientBg, ThemeToggle],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './login.html'
})
export class Login implements AfterViewInit {
  @ViewChild('card') card!: ElementRef<HTMLElement>;
  showPassword = signal(false);
  email = '';
  password = '';

  constructor(private router: Router, private auth: AuthService) {}

  togglePassword(): void {
    this.showPassword.update(v => !v);
  }

  onSubmit(): void {
    // Mockup: sin validación real todavía, solo iniciamos sesión y navegamos al shell.
    this.auth.login();
    this.router.navigate(['/app/dashboard']);
  }

  ngAfterViewInit(): void {
    const els = this.card.nativeElement.querySelectorAll('.gsap-in');
    gsap.set(els, { opacity: 0, y: 24 });
    gsap.to(els, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08, delay: 0.15 });
  }
}