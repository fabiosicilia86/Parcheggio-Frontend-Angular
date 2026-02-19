import { Component, inject, Injectable, ChangeDetectorRef, ViewChild, AfterViewInit } from '@angular/core';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormsModule} from '@angular/forms';
import { FormGroup, ReactiveFormsModule, Validators, FormControl } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {ProgressSpinnerMode, MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { Ingresso as ingressoServiceExt } from '../../services/ingresso';
import { Utils } from '../../services/utils';

@Component({
  selector: 'app-check-targa-ingresso',
  imports: [MatFormFieldModule, MatInputModule, FormsModule, MatIconModule, MatButtonModule, MatProgressSpinnerModule, ReactiveFormsModule],
  templateUrl: './check-targa.html',
  styleUrl: './check-targa.css',
})
export class CheckTarga {

  form: FormGroup;
  
  constructor(protected ingressoService: ingressoServiceExt, protected utilsService: Utils, private ref: ChangeDetectorRef) {
    this.form = new FormGroup({
      targa: new FormControl(ingressoService.targa, Validators.required)
    });
  }

  submit() {
    
    this.utilsService.showLoading = true;
    let endpoint = "api/admin/ingresso/check-targa";
    let postData = {
      targa: this.form.value.targa
    }
    this.utilsService.httpPostWithToken2(endpoint, postData).subscribe({
      next: (data: any) => { 
        this.utilsService.showLoading = false;
        this.ingressoService.targa = this.form.value.targa;
        if(data.targa_esistente == false) {
          this.ingressoService.step = "nuovoVeicolo";
        }
        else {
          this.ingressoService.veicolo.id = data.veicolo.id;
          this.ingressoService.veicolo.tipologia.nome = data.veicolo.tipologia.nome;
          this.ingressoService.veicolo.tipologia.prezzo_orario = data.veicolo.tipologia.prezzo_orario;
          this.ingressoService.veicolo.tipologia.prezzo_giornaliero = data.veicolo.tipologia.prezzo_giornaliero;
          this.ingressoService.step = "riepilogo";
        }
        this.ref.markForCheck();
      },
      error: (error: any) => { 
        //console.log(error);
        //error = JSON.parse(error);
        this.utilsService.showLoading = false;
        console.error(error);
        this.utilsService.showSnackBar(error.error);
        this.ref.markForCheck();
      }
    });
  }

}
