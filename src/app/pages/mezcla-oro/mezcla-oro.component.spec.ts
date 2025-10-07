import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MezclaOroComponent } from './mezcla-oro.component';

describe('MezclaOroComponent', () => {
  let component: MezclaOroComponent;
  let fixture: ComponentFixture<MezclaOroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MezclaOroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MezclaOroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});