import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-salario-calculadora',
  standalone: true,
  templateUrl: './salario-calculadora.component.html',
  styleUrl: './salario-calculadora.component.css',
  imports: [CommonModule, FormsModule],
})
export class SalarioCalculadoraComponent {
  nh: number = 0;
  tn: number = 0;
  salarioNeto: number = 0;
  calculado: boolean = false;

  calcular() {
    if (this.nh <= 40) {
      this.salarioNeto = this.nh * this.tn;
    } else {
      this.salarioNeto = 40 * this.tn + (this.nh - 40) * this.tn * 1.5;
    }
    this.calculado = true;
  }
}