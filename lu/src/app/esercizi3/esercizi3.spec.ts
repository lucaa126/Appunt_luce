import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Esercizi3 } from './esercizi3';

describe('Esercizi3', () => {
  let component: Esercizi3;
  let fixture: ComponentFixture<Esercizi3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Esercizi3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Esercizi3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
