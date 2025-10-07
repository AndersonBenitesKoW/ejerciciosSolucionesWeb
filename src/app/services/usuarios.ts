import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private usuarios: Usuario[] = [
    { id: 1, nombre: 'Juan Pérez', email: 'juan@example.com' },
    { id: 2, nombre: 'María García', email: 'maria@example.com' },
    { id: 3, nombre: 'Carlos López', email: 'carlos@example.com' }
  ];

  private usuariosSubject = new BehaviorSubject<Usuario[]>(this.usuarios);
  public usuarios$ = this.usuariosSubject.asObservable();

  constructor() { }

  getUsuarios(): Observable<Usuario[]> {
    return this.usuarios$;
  }

  agregarUsuario(usuario: Usuario): void {
    usuario.id = this.usuarios.length + 1;
    this.usuarios.push(usuario);
    this.usuariosSubject.next(this.usuarios);
  }

  eliminarUsuario(id: number): void {
    this.usuarios = this.usuarios.filter(u => u.id !== id);
    this.usuariosSubject.next(this.usuarios);
  }
}
