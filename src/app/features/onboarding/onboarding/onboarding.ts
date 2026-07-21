import { Component, ElementRef, AfterViewInit, ViewChild, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import gsap from 'gsap';
import { GradientBg } from '../../../shared/ui/gradient-bg/gradient-bg';
import { ThemeToggle } from '../../../shared/ui/theme-toggle/theme-toggle';
import { OnboardingService } from '../../../core/services/onboarding-service';
import { EmpresaService } from '../../../core/services/empresa-service';
import { DatosEmpresa } from '../../../shared/models/empresa';
import { RUBROS_DISPONIBLES } from '../../../shared/models/onboarding';

@Component({
  selector: 'app-onboarding',
  standalone: true,
  imports: [FormsModule, GradientBg, ThemeToggle],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './onboarding.html'
})
export class Onboarding implements AfterViewInit {
  @ViewChild('card') card!: ElementRef<HTMLElement>;

  readonly onboarding = inject(OnboardingService);
  private readonly empresaService = inject(EmpresaService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly rubros = RUBROS_DISPONIBLES;
  readonly paises: DatosEmpresa['pais'][] = ['Perú', 'Chile'];

  constructor() {
    // Si venimos de /register con companyName y ruc en query params, precargamos.
    const razonSocial = this.route.snapshot.queryParamMap.get('companyName');
    const ruc = this.route.snapshot.queryParamMap.get('ruc');
    if (razonSocial || ruc) {
      this.onboarding.precargar({
        ...(razonSocial ? { razonSocial } : {}),
        ...(ruc ? { ruc } : {})
      });
    }
  }

  ngAfterViewInit(): void {
    this.animarPaso();
  }

  private animarPaso(): void {
    const els = this.card.nativeElement.querySelectorAll('.gsap-in');
    gsap.set(els, { opacity: 0, y: 24 });
    gsap.to(els, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.06, delay: 0.05 });
  }

  actualizarCampo<K extends keyof DatosEmpresa>(campo: K, valor: DatosEmpresa[K]): void {
    this.onboarding.actualizarCampo(campo, valor);
  }

  get pasoValido(): boolean {
    const d = this.onboarding.datos();
    switch (this.onboarding.paso()) {
      case 1: return d.razonSocial.trim().length > 0 && d.ruc.trim().length > 0;
      case 2: return d.rubro.trim().length > 0 && !!d.pais;
      case 3: return true;
      default: return false;
    }
  }

  siguiente(): void {
    if (!this.pasoValido) return;
    this.onboarding.siguientePaso();
    setTimeout(() => this.animarPaso());
  }

  anterior(): void {
    this.onboarding.pasoAnterior();
    setTimeout(() => this.animarPaso());
  }

  finalizar(): void {
    const datos = this.onboarding.finalizarOnboarding();
    this.empresaService.actualizarDatos(datos);
    this.router.navigate(['/app/dashboard']);
  }
}