import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-personas', // <-- sin .component
  standalone: true,
  templateUrl: './personas.component.html',
  styleUrl: './personas.component.css',
  imports: [CommonModule, FormsModule], // <-- necesario para *ngIf y [(ngModel)]
})
export class PersonasComponent {
  nota1: number = 0;
  nota2: number = 0;
  prom: number = 0;
  cond1 = 'Aprobado';
  cond2 = 'Desaprobado';

  operar() {
    this.prom = (this.nota1 + this.nota2)/2;
  }
}
