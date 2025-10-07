import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MezclaChocolateComponent } from './mezcla-chocolate.component';

describe('MezclaChocolateComponent', () => {
  let component: MezclaChocolateComponent;
  let fixture: ComponentFixture<MezclaChocolateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MezclaChocolateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MezclaChocolateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});