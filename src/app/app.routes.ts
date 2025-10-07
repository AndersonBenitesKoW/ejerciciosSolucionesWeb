// app.routes.ts
import { Routes } from '@angular/router';
import { HeroPageComponent } from './pages/hero/hero-page.component';


export const routes: Routes = [
  { path: '', component: HeroPageComponent, pathMatch: 'full' }, // raíz en "/"
  { path: 'interes', loadComponent: () => import('./pages/interes-calculadora/interes-calculadora.component').then(m => m.InteresCalculadoraComponent) },
  { path: 'valor-futuro', loadComponent: () => import('./pages/valor-futuro-calculadora/valor-futuro-calculadora.component').then(m => m.ValorFuturoCalculadoraComponent) },
  { path: 'personas', loadComponent: () => import('./pages/personas/personas.component').then(m => m.PersonasComponent) },
  { path: 'salario', loadComponent: () => import('./pages/salario-calculadora/salario-calculadora.component').then(m => m.SalarioCalculadoraComponent) },
  { path: 'mezcla-leche', loadComponent: () => import('./pages/mezcla-leche/mezcla-leche.component').then(m => m.MezclaLecheComponent) },
  { path: 'mezcla-chocolate', loadComponent: () => import('./pages/mezcla-chocolate/mezcla-chocolate.component').then(m => m.MezclaChocolateComponent) },
  { path: 'mezcla-oro', loadComponent: () => import('./pages/mezcla-oro/mezcla-oro.component').then(m => m.MezclaOroComponent) },
  { path: 'hero', redirectTo: '', pathMatch: 'full' },
  { path: 'dragonball', loadComponent: () => import('./pages/dragonball/dragonball-page.component').then(m => m.DragonballPageComponent) },
  { path: 'usuarios', loadComponent: () => import('./pages/usuarios/usuarios').then(m => m.Usuarios) },
  { path: 'productos-usuarios', loadComponent: () => import('./pages/productos-usuarios/productos-usuarios').then(m => m.ProductosUsuarios) },
  { path: 'prueba', loadComponent: () => import('./pages/prueba.component/prueba.component').then(m => m.PruebaComponent) },
  { path: '**', redirectTo: '' }
];
