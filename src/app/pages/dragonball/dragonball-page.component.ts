import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Signal } from '@angular/core';

@Component({
  selector: 'app-dragonball-page.component',
  imports: [CommonModule,FormsModule],
  templateUrl: './dragonball-page.component.html',
  styleUrl: './dragonball-page.component.css'
})
export class DragonballPageComponent {

  
discurso= signal('este es el signal de dragon ball')


  
}
