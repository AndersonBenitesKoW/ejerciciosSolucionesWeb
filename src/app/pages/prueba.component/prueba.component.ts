import { Component } from '@angular/core';
import { SafeResourceUrl } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';


interface Producto {
  id: number;
  nombre: string;
  precio: number;
}


@Component({
  selector: 'app-prueba.component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prueba.component.html',
  styleUrls: ['./prueba.component.css']
})
export class PruebaComponent {


  consoleLog() {
    console.log('Hola desde PruebaComponent');
  }


greet(name:string): string {

  return `Hello, ${name}!`;
  
}

 message : string= this.greet("anderson");
  isacative: boolean = true;
  haspermission = false;

decimal: number = 42;
hexadecimal: number = 0x2A; 
binary: number = 0b101010;
octal: number = 0o52;
bigint: bigint = 9007199254741991n;
fullname: string = `jhon Doe`;
age: number = 25;
color: string = "blue";
float: number = 3.14;
sentence: string = `Hello, my name is ${this.fullname}. I'm ${this.age} years old and my favorite color is ${this.color}.`;

bignum: bigint = 1234567890123456789012345678901234567890n;
bignum2: bigint = BigInt(1234567890123456789012345678901234567890);

unikey: symbol = Symbol('description');
object ={[this.unikey]: 'this is a unique value'};

//aqui van los objetos de prueba


isLoggedIn = true;
  cargando = false;

  user: { nombre: string } | null = { nombre: 'Anthony' };

  // *ngFor
 productos: Producto[] | undefined = [
    { id: 1, nombre: 'Café', precio: 12.5 },
    { id: 2, nombre: 'Té', precio: 9.9 },
    { id: 3, nombre: 'Chocolate', precio: 15.0 },
  ];

  categorias = [
    { nombre: 'Bebidas', items: ['Café', 'Té'] },
    { nombre: 'Dulces', items: ['Chocolate'] },
  ];

  // alias con *ngIf (ejemplo)
  getPerfil() {
    return this.user; // podría ser null
  }

  // trackBy para rendimiento
  trackById(_i: number, item: Producto) {
    return item.id;
  }


}
