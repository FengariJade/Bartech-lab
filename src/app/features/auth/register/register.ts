import { Component, ElementRef, AfterViewInit, ViewChild, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import gsap from 'gsap';
import { GradientBg } from '../../../shared/ui/gradient-bg/gradient-bg';
import { ThemeToggle } from '../../../shared/ui/theme-toggle/theme-toggle';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink, GradientBg, ThemeToggle],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './register.html'
})
export class Register implements AfterViewInit {
  @ViewChild('card') card!: ElementRef<HTMLElement>;
  companyName = '';
  ruc = '';
  email = '';
  password = '';

  constructor(private router: Router) {}

  onSubmit(): void {
    this.router.navigate(['/verificacion-email'], {
      queryParams: {
        email: this.email || 'tucorreo@empresa.com',
        companyName: this.companyName,
        ruc: this.ruc
      }
    });
  }

  ngAfterViewInit(): void {
    const els = this.card.nativeElement.querySelectorAll('.gsap-in');
    gsap.set(els, { opacity: 0, y: 24 });
    gsap.to(els, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08, delay: 0.15 });
  }

}