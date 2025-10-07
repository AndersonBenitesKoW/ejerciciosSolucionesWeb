import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MezclaLecheComponent } from './mezcla-leche.component';

describe('MezclaLecheComponent', () => {
  let component: MezclaLecheComponent;
  let fixture: ComponentFixture<MezclaLecheComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MezclaLecheComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MezclaLecheComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});