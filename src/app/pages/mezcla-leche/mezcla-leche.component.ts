import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mezcla-leche',
  standalone: true,
  templateUrl: './mezcla-leche.component.html',
  styleUrl: './mezcla-leche.component.css',
  imports: [CommonModule, FormsModule],
})
export class MezclaLecheComponent {
  precioVaca: number = 0.50;
  precioOveja: number = 0.80;
  totalLitros: number = 300;
  precioMedio: number = 0.70;

  litrosVaca: number = 0;
  litrosOveja: number = 0;
  calculado: boolean = false;
  pasos: string[] = [];

  calcular() {
    this.pasos = [];
    const totalCosto = this.precioMedio * this.totalLitros;

    this.pasos.push(`Ecuación 1: V + O = ${this.totalLitros}`);
    this.pasos.push(`Ecuación 2: ${this.precioVaca}V + ${this.precioOveja}O = ${totalCosto.toFixed(2)}`);

    // Resolver para O
    const diffPrecio = this.precioOveja - this.precioVaca;
    this.litrosOveja = (totalCosto - this.precioVaca * this.totalLitros) / diffPrecio;
    this.litrosVaca = this.totalLitros - this.litrosOveja;

    this.pasos.push(`De la ecuación 1: V = ${this.totalLitros} - O`);
    this.pasos.push(`Sustituyendo en ecuación 2: ${this.precioVaca}(${this.totalLitros} - O) + ${this.precioOveja}O = ${totalCosto.toFixed(2)}`);
    this.pasos.push(`${(this.precioVaca * this.totalLitros).toFixed(2)} - ${this.precioVaca}O + ${this.precioOveja}O = ${totalCosto.toFixed(2)}`);
    this.pasos.push(`${(this.precioVaca * this.totalLitros).toFixed(2)} + ${(diffPrecio).toFixed(2)}O = ${totalCosto.toFixed(2)}`);
    this.pasos.push(`${(diffPrecio).toFixed(2)}O = ${(totalCosto - this.precioVaca * this.totalLitros).toFixed(2)}`);
    this.pasos.push(`O = ${(totalCosto - this.precioVaca * this.totalLitros).toFixed(2)} / ${diffPrecio.toFixed(2)} = ${this.litrosOveja.toFixed(2)}`);
    this.pasos.push(`V = ${this.totalLitros} - ${this.litrosOveja.toFixed(2)} = ${this.litrosVaca.toFixed(2)}`);

    this.calculado = true;
  }
}