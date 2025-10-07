import { UpperCasePipe } from "@angular/common";
import { Component, computed, signal } from "@angular/core";

@Component({

   standalone: true,
    templateUrl: './hero-page.component.html',
    imports: [UpperCasePipe], 
}
)  
export class HeroPageComponent {

name =signal('ironman');

age = signal(45);

herodescription = computed(() =>{
  
  
  const description = `${this.name()} 
- ${this.age()} `; 
return description;
}

);

capitalizeName =
computed(() => this.name().toUpperCase());




changeHero() {
this.name.set('spiderman');
this.age.set(22);  
}

resetForm() {
this.name.set('ironman');
this.age.set(45);   
}
changeAge() {
  this.age.set(60);
}
}