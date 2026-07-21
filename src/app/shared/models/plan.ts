export type PlanId = 'free' | 'starter' | 'pro' | 'enterprise';

export interface Plan {
  id: PlanId;
  nombre: string;
  precioMensual: number | null; // null = "Personalizado" (Enterprise)
  descripcion: string;
  features: string[];
  destacado?: boolean;
}

export const PLANES: Plan[] = [
  { id: 'free', nombre: 'Free', precioMensual: 0, descripcion: 'Para explorar la plataforma', features: ['1 usuario', '3 alertas activas', 'Buscador básico', 'Soporte por email'] },
  { id: 'starter', nombre: 'Starter', precioMensual: 49, descripcion: 'Para equipos pequeños que empiezan a postular', features: ['3 usuarios', '15 alertas activas', 'Constructor de expedientes', 'Reportes básicos', 'Soporte por email'] },
  { id: 'pro', nombre: 'Pro', precioMensual: 129, descripcion: 'Para equipos con pipeline activo de postulaciones', features: ['10 usuarios', 'Alertas ilimitadas', 'Asistente IA - LIA', 'Reportes y estudio de mercado', 'Fuentes personalizadas', 'Soporte prioritario'], destacado: true },
  { id: 'enterprise', nombre: 'Enterprise', precioMensual: null, descripcion: 'Para organizaciones con necesidades a medida', features: ['Usuarios ilimitados', 'SSO y permisos avanzados', 'Integraciones a medida', 'Soporte dedicado'] }
];