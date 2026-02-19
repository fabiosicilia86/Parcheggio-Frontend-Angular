import { Component, inject, Injectable, ChangeDetectorRef, ViewChild, AfterViewInit } from '@angular/core';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormsModule} from '@angular/forms';
import { FormGroup, ReactiveFormsModule, Validators, FormControl } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import { Utils } from '../services/utils';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {ProgressSpinnerMode, MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { Ingresso as ingressoServiceExt } from '../services/ingresso';
import { CheckTarga } from './check-targa/check-targa';
import { NuovoVeicolo } from './nuovo-veicolo/nuovo-veicolo';
import { Riepilogo } from './riepilogo/riepilogo';

@Component({
  selector: 'app-ingresso',
  imports: [MatFormFieldModule, MatInputModule, CheckTarga, NuovoVeicolo, MatIconModule, MatButtonModule, RouterLink, MatProgressSpinnerModule, Riepilogo],
  templateUrl: './ingresso.html',
  styleUrl: './ingresso.css',
})
export class Ingresso {

  

  constructor(public ingressoService: ingressoServiceExt) {
    this.initIngresso();
  }

  initIngresso() {
    this.ingressoService.step = "checkTarga";
    this.ingressoService.tipologiaPagamento = "";
    this.ingressoService.targa = "";
    this.ingressoService.veicolo = {
    id: '',
    tipologia: {
      nome: '',
      prezzo_orario: '',
      prezzo_giornaliero: ''
    }
  };
  }
  

}
