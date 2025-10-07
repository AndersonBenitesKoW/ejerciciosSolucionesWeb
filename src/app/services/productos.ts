import { Injectable } from '@angular/core';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  descripcion: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  private productos: Producto[] = [
    { id: 1, nombre: 'Producto 1', precio: 10.99, descripcion: 'Descripción del producto 1' },
    { id: 2, nombre: 'Producto 2', precio: 15.50, descripcion: 'Descripción del producto 2' },
    { id: 3, nombre: 'Producto 3', precio: 20.00, descripcion: 'Descripción del producto 3' }
  ];

  constructor() { }

  // Obtener todos los productos
  getProductos(): Producto[] {
    return this.productos;
  }

  // Obtener un producto por ID
  getProducto(id: number): Producto | undefined {
    return this.productos.find(producto => producto.id === id);
  }

  // Agregar un nuevo producto
  addProducto(producto: Producto): void {
    this.productos.push(producto);
  }

  // Actualizar un producto existente
  updateProducto(id: number, updatedProducto: Partial<Producto>): void {
    const index = this.productos.findIndex(producto => producto.id === id);
    if (index !== -1) {
      this.productos[index] = { ...this.productos[index], ...updatedProducto };
    }
  }

  // Eliminar un producto
  deleteProducto(id: number): void {
    this.productos = this.productos.filter(producto => producto.id !== id);
  }
}