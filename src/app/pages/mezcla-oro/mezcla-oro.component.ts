import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mezcla-oro',
  standalone: true,
  templateUrl: './mezcla-oro.component.html',
  styleUrl: './mezcla-oro.component.css',
  imports: [CommonModule, FormsModule],
})
export class MezclaOroComponent {
  pureza1: number = 80;
  pureza2: number = 95;
  totalKg: number = 5;
  purezaDeseada: number = 86;

  kgLingote1: number = 0;
  kgLingote2: number = 0;
  calculado: boolean = false;
  pasos: string[] = [];

  calcular() {
    this.pasos = [];
    const pureza1Decimal = this.pureza1 / 100;
    const pureza2Decimal = this.pureza2 / 100;
    const purezaDeseadaDecimal = this.purezaDeseada / 100;

    const totalOroDeseado = purezaDeseadaDecimal * this.totalKg;

    this.pasos.push(`Ecuación 1: x + y = ${this.totalKg}`);
    this.pasos.push(`Ecuación 2: ${pureza1Decimal}x + ${pureza2Decimal}y = ${totalOroDeseado.toFixed(2)}`);

    // Resolver para y
    const diffPureza = pureza2Decimal - pureza1Decimal;
    this.kgLingote2 = (totalOroDeseado - pureza1Decimal * this.totalKg) / diffPureza;
    this.kgLingote1 = this.totalKg - this.kgLingote2;

    this.pasos.push(`De la ecuación 1: x = ${this.totalKg} - y`);
    this.pasos.push(`Sustituyendo en ecuación 2: ${pureza1Decimal}(${this.totalKg} - y) + ${pureza2Decimal}y = ${totalOroDeseado.toFixed(2)}`);
    this.pasos.push(`${(pureza1Decimal * this.totalKg).toFixed(2)} - ${pureza1Decimal}y + ${pureza2Decimal}y = ${totalOroDeseado.toFixed(2)}`);
    this.pasos.push(`${(pureza1Decimal * this.totalKg).toFixed(2)} + ${(diffPureza).toFixed(2)}y = ${totalOroDeseado.toFixed(2)}`);
    this.pasos.push(`${(diffPureza).toFixed(2)}y = ${(totalOroDeseado - pureza1Decimal * this.totalKg).toFixed(2)}`);
    this.pasos.push(`y = ${(totalOroDeseado - pureza1Decimal * this.totalKg).toFixed(2)} / ${diffPureza.toFixed(2)} = ${this.kgLingote2.toFixed(2)}`);
    this.pasos.push(`x = ${this.totalKg} - ${this.kgLingote2.toFixed(2)} = ${this.kgLingote1.toFixed(2)}`);

    this.calculado = true;
  }
}