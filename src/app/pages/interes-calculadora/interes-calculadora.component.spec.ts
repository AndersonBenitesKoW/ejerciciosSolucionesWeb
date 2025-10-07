import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InteresCalculadoraComponent } from './interes-calculadora.component';

describe('InteresCalculadoraComponent', () => {
  let component: InteresCalculadoraComponent;
  let fixture: ComponentFixture<InteresCalculadoraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InteresCalculadoraComponent] // standalone
    }).compileComponents();

    fixture = TestBed.createComponent(InteresCalculadoraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
