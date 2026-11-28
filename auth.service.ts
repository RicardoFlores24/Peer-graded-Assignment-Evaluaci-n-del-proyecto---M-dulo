import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private conectado = false;

  iniciarSesion(): void {
    this.conectado = true;
  }

  cerrarSesion(): void {
    this.conectado = false;
  }

  estaLogueado(): boolean {
    return this.conectado;
  }
}
