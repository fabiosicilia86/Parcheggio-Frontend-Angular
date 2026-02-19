import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckTarga } from './check-targa';

describe('CheckTarga', () => {
  let component: CheckTarga;
  let fixture: ComponentFixture<CheckTarga>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckTarga]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CheckTarga);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
