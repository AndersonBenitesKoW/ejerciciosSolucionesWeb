import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ValorFuturoCalculadoraComponent } from './valor-futuro-calculadora.component';

describe('ValorFuturoCalculadoraComponent', () => {
  let component: ValorFuturoCalculadoraComponent;
  let fixture: ComponentFixture<ValorFuturoCalculadoraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValorFuturoCalculadoraComponent] // standalone
    }).compileComponents();

    fixture = TestBed.createComponent(ValorFuturoCalculadoraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
