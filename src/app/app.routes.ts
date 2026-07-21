import { Routes } from '@angular/router';
import { authGuard } from './core/guard/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./features/auth/login/login').then(m => m.Login) },
  { path: 'register', loadComponent: () => import('./features/auth/register/register').then(m => m.Register) },
  { path: 'forgot-password', loadComponent: () => import('./features/auth/forgot-password/forgot-password').then(m => m.ForgotPassword) },
  { path: 'verificacion-email', loadComponent: () => import('./features/auth/verificacion-email/verificacion-email').then(m => m.VerificacionEmail) },
  { path: 'onboarding', loadComponent: () => import('./features/onboarding/onboarding/onboarding').then(m => m.Onboarding) },
  {
    path: 'app',
    loadComponent: () => import('./layout/shell/shell').then(m => m.Shell),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard/dashboard').then(m => m.Dashboard) },
      { path: 'busqueda', loadComponent: () => import('./features/busqueda/busqueda/busqueda').then(m => m.Busqueda) },
      { path: 'licitacion/:id', loadComponent: () => import('./features/licitacion-detalle/licitacion-detalle/licitacion-detalle').then(m => m.LicitacionDetalle) },
      { path: 'alertas', loadComponent: () => import('./features/alertas/alertas/alertas').then(m => m.Alertas) },
      { path: 'postulaciones', redirectTo: 'mis-negocios', pathMatch: 'full' },
      { path: 'mis-negocios', loadComponent: () => import('./features/postulaciones/postulaciones/postulaciones').then(m => m.Postulaciones) },
      { path: 'expedientes', loadComponent: () => import('./features/expedientes/expedientes/expedientes').then(m => m.Expedientes) },
      { path: 'documentos', loadComponent: () => import('./features/documentos/documentos/documentos').then(m => m.Documentos) },
      { path: 'reportes', loadComponent: () => import('./features/reportes/reportes/reportes').then(m => m.Reportes) },
      { path: 'calendario', loadComponent: () => import('./features/calendario/calendario/calendario').then(m => m.Calendario) },
      { path: 'configuracion', loadComponent: () => import('./features/configuracion/configuracion/configuracion').then(m => m.Configuracion) },
      { path: 'perfil-empresa', redirectTo: 'configuracion', pathMatch: 'full' },
      { path: 'fuentes', redirectTo: 'configuracion', pathMatch: 'full' },
      { path: 'equipo', redirectTo: 'configuracion', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: 'login' }
];