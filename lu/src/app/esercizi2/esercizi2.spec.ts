import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Esercizi2 } from './esercizi2';

describe('Esercizi2', () => {
  let component: Esercizi2;
  let fixture: ComponentFixture<Esercizi2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Esercizi2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Esercizi2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
