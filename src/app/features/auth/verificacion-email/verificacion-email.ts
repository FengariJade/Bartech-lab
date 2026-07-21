import { Component, ElementRef, AfterViewInit, OnDestroy, ViewChild, ViewChildren, QueryList, CUSTOM_ELEMENTS_SCHEMA, signal, computed } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import gsap from 'gsap';
import { GradientBg } from '../../../shared/ui/gradient-bg/gradient-bg';
import { ThemeToggle } from '../../../shared/ui/theme-toggle/theme-toggle';

@Component({
  selector: 'app-verificacion-email',
  standalone: true,
  imports: [RouterLink, GradientBg, ThemeToggle],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './verificacion-email.html'
})
export class VerificacionEmail implements AfterViewInit, OnDestroy {
  @ViewChild('card') card!: ElementRef<HTMLElement>;
  @ViewChildren('digit') digitInputs!: QueryList<ElementRef<HTMLInputElement>>;

  readonly email = signal('tucorreo@empresa.com');
  readonly digits = signal<string[]>(['', '', '', '', '', '']);
  readonly codigoCompleto = computed(() => this.digits().every(d => d.length === 1));
  readonly error = signal(false);
  readonly cooldown = signal(30);
  readonly puedeReenviar = computed(() => this.cooldown() === 0);

  private intervalId?: ReturnType<typeof setInterval>;

  constructor(private route: ActivatedRoute, private router: Router) {
    const emailParam = this.route.snapshot.queryParamMap.get('email');
    if (emailParam) this.email.set(emailParam);
  }

  ngAfterViewInit(): void {
    const els = this.card.nativeElement.querySelectorAll('.gsap-in');
    gsap.set(els, { opacity: 0, y: 24 });
    gsap.to(els, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08, delay: 0.15 });
    this.iniciarCooldown();
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  private iniciarCooldown(): void {
    this.cooldown.set(30);
    if (this.intervalId) clearInterval(this.intervalId);
    this.intervalId = setInterval(() => {
      this.cooldown.update(v => {
        if (v <= 1) {
          clearInterval(this.intervalId);
          return 0;
        }
        return v - 1;
      });
    }, 1000);
  }

  onDigitInput(index: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/[^0-9]/g, '').slice(-1);

    this.digits.update(arr => {
      const copy = [...arr];
      copy[index] = value;
      return copy;
    });
    input.value = value;
    this.error.set(false);

    if (value && index < 5) {
      this.digitInputs.get(index + 1)?.nativeElement.focus();
    }
  }

  onDigitKeydown(index: number, event: KeyboardEvent): void {
    if (event.key === 'Backspace' && !this.digits()[index] && index > 0) {
      this.digitInputs.get(index - 1)?.nativeElement.focus();
    }
  }

  onPaste(event: ClipboardEvent): void {
    const pasted = event.clipboardData?.getData('text').replace(/[^0-9]/g, '').slice(0, 6);
    if (!pasted) return;
    event.preventDefault();
    const nuevos = pasted.split('');
    this.digits.set([...nuevos, ...Array(6 - nuevos.length).fill('')]);
    this.digitInputs.forEach((ref, i) => { ref.nativeElement.value = nuevos[i] ?? ''; });
    const lastIndex = Math.min(nuevos.length, 5);
    this.digitInputs.get(lastIndex)?.nativeElement.focus();
  }

  reenviar(): void {
    if (!this.puedeReenviar()) return;
    this.digits.set(['', '', '', '', '', '']);
    this.digitInputs.forEach(ref => ref.nativeElement.value = '');
    this.digitInputs.get(0)?.nativeElement.focus();
    this.iniciarCooldown();
  }

  verificar(): void {
    if (!this.codigoCompleto()) {
      this.error.set(true);
      return;
    }
    const companyName = this.route.snapshot.queryParamMap.get('companyName');
    const ruc = this.route.snapshot.queryParamMap.get('ruc');
    this.router.navigate(['/onboarding'], {
      queryParams: { companyName, ruc }
    });
  }
}