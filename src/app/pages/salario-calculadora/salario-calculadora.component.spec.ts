import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalarioCalculadoraComponent } from './salario-calculadora.component';

describe('SalarioCalculadoraComponent', () => {
  let component: SalarioCalculadoraComponent;
  let fixture: ComponentFixture<SalarioCalculadoraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalarioCalculadoraComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalarioCalculadoraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});