import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-interes-calculadora',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './interes-calculadora.component.html',
  styleUrls: ['./interes-calculadora.component.css']
})
export class InteresCalculadoraComponent {
  // Entradas (usamos signals por simplicidad reactiva)
  capital = signal<number | null>(null);  // Va
  tasa    = signal<number | null>(null);  // i (anual) en % o decimal
  tiempo  = signal<number | null>(null);  // t en años

  // Normalizamos tasa: si es >=1.5 asumimos que vino en %, la pasamos a decimal
  tasaDecimal = computed(() => {
    const i = this.tasa();
    if (i == null) return null;
    return i > 1 ? i / 100 : i;
  });

  tipoCalculo = computed<'compuesto' | 'simple' | null>(() => {
    const t = this.tiempo();
    if (t == null) return null;
    return t === 5 ? 'compuesto' : 'simple';
  });

  interes = computed<number | null>(() => {
    const Va = this.capital();
    const i  = this.tasaDecimal();
    const t  = this.tiempo();
    const tipo = this.tipoCalculo();

    if (Va == null || i == null || t == null || i < 0 || Va < 0 || t < 0) return null;

    if (tipo === 'compuesto') {
      return Va * (Math.pow(1 + i, t) - 1);
    } else if (tipo === 'simple') {
      return Va * i * t;
    }
    return null;
  });

  montoFinal = computed<number | null>(() => {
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
