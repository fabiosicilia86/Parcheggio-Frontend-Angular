import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuovoTipologiaVeicolo } from './nuovo-tipologia-veicolo';

describe('NuovoTipologiaVeicolo', () => {
  let component: NuovoTipologiaVeicolo;
  let fixture: ComponentFixture<NuovoTipologiaVeicolo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuovoTipologiaVeicolo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NuovoTipologiaVeicolo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
