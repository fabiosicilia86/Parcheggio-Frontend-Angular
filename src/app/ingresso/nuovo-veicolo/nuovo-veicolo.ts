import { Component, inject, Injectable, ChangeDetectorRef, ViewChild, AfterViewInit } from '@angular/core';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormsModule} from '@angular/forms';
import { FormGroup, ReactiveFormsModule, Validators, FormControl } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import { Utils } from '../../services/utils';
import {MatIconModule} from '@angular/material/icon';
import {ProgressSpinnerMode, MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { Ingresso as ingressoServiceExt } from '../../services/ingresso';
import {MatSelectModule} from '@angular/material/select';

@Component({
  selector: 'app-nuovo-veicolo-ingresso',
  imports: [MatFormFieldModule, MatInputModule, FormsModule, MatIconModule, MatButtonModule, MatProgressSpinnerModule, ReactiveFormsModule, MatSelectModule],
  templateUrl: './nuovo-veicolo.html',
  styleUrl: './nuovo-veicolo.css',
})
export class NuovoVeicolo {


  form: FormGroup;
  tipologieVeicoli: any;
  
  constructor(protected ingressoService: ingressoServiceExt, protected utilsService: Utils, private ref: ChangeDetectorRef) {
    this.form = new FormGroup({
      tipologia_id: new FormControl('', Validators.required)
    });
    this.getTipologieVeicoli();
  }

  getTipologieVeicoli() {
    let endpoint = "api/admin/tipologie-veicoli";
    this.utilsService.httpGetWithToken(endpoint).subscribe({
      next: (data: any) => {
        console.log(data);
        this.tipologieVeicoli = data;
        //this.ref.markForCheck();
      },
      error: (error: any) => {
        console.error(error);
        this.utilsService.showSnackBar(error.error);
        this.ref.markForCheck();
      }
    });
  }

  submit() {
    let endpoint = "api/admin/ingresso/crea-veicolo";
    let postData = {
      targa: this.ingressoService.targa,
      tipologia_id: this.form.value.tipologia_id
    }
    this.utilsService.httpPostWithToken2(endpoint, postData).subscribe({
      next: (data: any) => {
        this.ingressoService.veicolo.id = data.id;
        this.ingressoService.veicolo.tipologia.nome = data.tipologia.nome;
        this.ingressoService.veicolo.tipologia.prezzo_orario = data.tipologia.prezzo_orario;
        this.ingressoService.veicolo.tipologia.prezzo_giornaliero = data.tipologia.prezzo_giornaliero;
        this.ingressoService.step = "riepilogo";
        this.ref.markForCheck();
      },
      error: (error: any) => {
        console.error(error);
        this.utilsService.showSnackBar(error.error);
        this.ref.markForCheck();
      }
    });
  }

}
