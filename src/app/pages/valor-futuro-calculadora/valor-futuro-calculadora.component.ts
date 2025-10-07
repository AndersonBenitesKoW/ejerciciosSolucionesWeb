import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-valor-futuro-calculadora',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './valor-futuro-calculadora.component.html',
  styleUrls: ['./valor-futuro-calculadora.component.css']
})
export class ValorFuturoCalculadoraComponent {
  // Entradas
  capital = signal<number | null>(null);  // Va
  tasa    = signal<number | null>(null);  // i (anual) en % o decimal
  tiempo  = signal<number | null>(null);  // t en años

  // Normaliza tasa: si viene como 12 => 0.12
  tasaDecimal = computed(() => {
    const i = this.tasa();
    if (i == null) return null;
    return i > 1 ? i / 100 : i;
  });

  // Regla del enunciado: más de 6 años => compuesto
  tipoCalculo = computed<'compuesto' | 'simple' | null>(() => {
    const t = this.tiempo();
    if (t == null) return null;
    return t > 6 ? 'compuesto' : 'simple';
  });

  interes = computed<number | null>(() => {
    const Va = this.capital();
    const i  = this.tasaDecimal();
    const t  = this.tiempo();
    const tipo = this.tipoCalculo();
    if (Va == null || i == null || t == null || i < 0 || Va < 0 || t < 0) return null;

    return tipo === 'compuesto'
      ? Va * (Math.pow(1 + i, t) - 1)
      : Va * i * t;
  });

  valorFuturo = computed<number | null>(() => {
    const Va = this.capital();
    const I  = this.interes();
    if (Va == null || I == null) return null;
    return Va + I;
  });

  limpiar() {
    this.capital.set(null);
    this.tasa.set(null);
    this.tiempo.set(null);
  }
}
