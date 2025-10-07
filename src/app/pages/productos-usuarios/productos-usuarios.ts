import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuariosService, Usuario } from '../../services/usuarios';
import { ProductosService, Producto } from '../../services/productos';

@Component({
  selector: 'app-productos-usuarios',
  imports: [CommonModule, FormsModule],
  templateUrl: './productos-usuarios.html',
  styleUrl: './productos-usuarios.css'
})
export class ProductosUsuarios implements OnInit {
  usuarios: Usuario[] = [];
  productos: Producto[] = [];
  nuevoUsuario: Usuario = { id: 0, nombre: '', email: '' };
  nuevoProducto: Producto = { id: 0, nombre: '', precio: 0, descripcion: '' };

  constructor(
    private usuariosService: UsuariosService,
    private productosService: ProductosService
  ) {}

  ngOnInit(): void {
    this.usuariosService.getUsuarios().subscribe(data => {
      this.usuarios = data;
    });
    this.productos = this.productosService.getProductos();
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

  agregarProducto(): void {
    if (this.nuevoProducto.nombre && this.nuevoProducto.precio > 0) {
      this.nuevoProducto.id = this.productos.length + 1;
      this.productosService.addProducto({ ...this.nuevoProducto });
      this.productos = this.productosService.getProductos(); // Refresh
      this.nuevoProducto = { id: 0, nombre: '', precio: 0, descripcion: '' };
    }
  }

  eliminarProducto(id: number): void {
    this.productosService.deleteProducto(id);
    this.productos = this.productosService.getProductos(); // Refresh
  }
}