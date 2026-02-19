import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModificaTipologiaVeicolo } from './modifica-tipologia-veicolo';

describe('ModificaTipologiaVeicolo', () => {
  let component: ModificaTipologiaVeicolo;
  let fixture: ComponentFixture<ModificaTipologiaVeicolo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModificaTipologiaVeicolo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModificaTipologiaVeicolo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
