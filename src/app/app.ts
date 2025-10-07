import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { NavbarComponent } from './pages/components/shared/navbar/navbar.component';
import { MezclaChocolateComponent } from "./pages/mezcla-chocolate/mezcla-chocolate.component";
import { PruebaComponent } from "./pages/prueba.component/prueba.component";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NavbarComponent, MezclaChocolateComponent, PruebaComponent],
  standalone: true, 
  
})
export class Appcomponent {
  protected readonly title = signal('angularsito');
}
