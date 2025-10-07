import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mezcla-chocolate',
  standalone: true,
  templateUrl: './mezcla-chocolate.component.html',
  styleUrl: './mezcla-chocolate.component.css',
  imports: [CommonModule, FormsModule],
})
export class MezclaChocolateComponent {
  cantidad1: number = 5;
  precio1: number = 3;
  cantidad2: number = 7;
  precio2: number = 4;

  precioMedio: number = 0;
  calculado: boolean = false;
  pasos: string[] = [];

  calcular() {
    this.pasos = [];
    const totalCosto = this.cantidad1 * this.precio1 + this.cantidad2 * this.precio2;
    const totalCantidad = this.cantidad1 + this.cantidad2;
    this.precioMedio = totalCosto / totalCantidad;

    this.pasos.push(`Costo total = (${this.cantidad1} × ${this.precio1}) + (${this.cantidad2} × ${this.precio2}) = ${totalCosto.toFixed(2)} €`);
    this.pasos.push(`Cantidad total = ${this.cantidad1} + ${this.cantidad2} = ${totalCantidad} kg`);
    this.pasos.push(`Precio medio = ${totalCosto.toFixed(2)} € / ${totalCantidad} kg = ${this.precioMedio.toFixed(2)} €/kg`);

    this.calculado = true;
  }
}