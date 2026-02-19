import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MostraTipologiaVeicolo } from './mostra-tipologia-veicolo';

describe('MostraTipologiaVeicolo', () => {
  let component: MostraTipologiaVeicolo;
  let fixture: ComponentFixture<MostraTipologiaVeicolo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MostraTipologiaVeicolo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MostraTipologiaVeicolo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
