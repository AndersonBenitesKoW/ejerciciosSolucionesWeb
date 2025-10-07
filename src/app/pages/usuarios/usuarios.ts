import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuariosService, Usuario } from '../../services/usuarios';

@Component({
  selector: 'app-usuarios',
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css'
})
export class Usuarios implements OnInit {
  usuarios: Usuario[] = [];
  nuevoUsuario: Usuario = { id: 0, nombre: '', email: '' };

  constructor(private usuariosService: UsuariosService) {}

  ngOnInit(): void {
    this.usuariosService.getUsuarios().subscribe(data => {
      this.usuarios = data;
    });
  }

  agregarUsuario(): void {
    if (this.nuevoUsuario.nombre && this.nuevoUsuario.email) {
      this.usuariosService.agregarUsuario({ ...this.nuevoUsuario });
      this.nuevoUsuario = { id: 0, nombre: '', email: '' };
    }
  }

  eliminarUsuario(id: number): void {
    this.usuariosService.eliminarUsuario(id);
  }
}
