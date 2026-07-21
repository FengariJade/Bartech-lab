import { Injectable, signal } from '@angular/core';

export interface UsuarioSesion {
  nombre: string;
  rol: string;
  email: string;
  iniciales: string;
}

const USUARIO_MOCK: UsuarioSesion = {
  nombre: 'María Jara',
  rol: 'Analista',
  email: 'maria.jara@bartechlab.com',
  iniciales: 'MJ'
};

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly _usuario = signal<UsuarioSesion | null>(USUARIO_MOCK);
  readonly usuario = this._usuario.asReadonly();

  get estaAutenticado(): boolean {
    return this._usuario() !== null;
  }

  login(usuario: UsuarioSesion = USUARIO_MOCK): void {
    this._usuario.set(usuario);
  }

  logout(): void {
    this._usuario.set(null);
  }
}