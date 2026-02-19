import { Component, ChangeDetectorRef, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet, ActivatedRoute } from '@angular/router';
import { FormGroup, ReactiveFormsModule, Validators, FormControl } from '@angular/forms';
import {FormsModule} from '@angular/forms';
import { Utils } from '../../services/utils';
import { HttpClient } from '@angular/common/http';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatButtonModule} from '@angular/material/button';
import {ProgressSpinnerMode, MatProgressSpinnerModule} from '@angular/material/progress-spinner';

@Component({
  selector: 'app-modifica-tipologia-veicolo',
  imports: [RouterLink, FormsModule, ReactiveFormsModule, MatInputModule, MatFormFieldModule, MatIconModule, MatCheckboxModule, MatButtonModule, MatProgressSpinnerModule],
  templateUrl: './modifica-tipologia-veicolo.html',
  styleUrl: './modifica-tipologia-veicolo.css',
})
export class ModificaTipologiaVeicolo {


  showSpinner = false;
  tipologiaForm: FormGroup;
  private activatedRoute = inject(ActivatedRoute);
  idTipologia = null;

  constructor(
    protected utilsService: Utils, private _http: HttpClient, private router: Router, private _ref: ChangeDetectorRef
  ) {
    this.tipologiaForm = new FormGroup({
      nome: new FormControl('', Validators.required),
      prezzo_orario: new FormControl('', Validators.required),
      prezzo_giornaliero: new FormControl('', Validators.required),
      posti_disponibili: new FormControl('', Validators.required),
      has_targa: new FormControl(false),
    });
    this.activatedRoute.params.subscribe((params) => {
      this.idTipologia = params['id'];
      this.getTipologia();
    });
  }

  getTipologia() {
    //this.utilsService.showLoading = true;
    this.showSpinner = true;
    console.log(this.tipologiaForm);
    let endpoint = "api/admin/tipologie-veicoli/get/" + this.idTipologia;
    this.utilsService.httpGetWithToken(endpoint).subscribe({
      next: (data: any) => { 
        //this.utilsService.showLoading = false;
        this.showSpinner = false;
        this.tipologiaForm.value.nome = data.nome;
        this.tipologiaForm = new FormGroup({
          nome: new FormControl(data.nome, Validators.required),
          prezzo_orario: new FormControl(data.prezzo_orario, Validators.required),
          prezzo_giornaliero: new FormControl(data.prezzo_giornaliero, Validators.required),
          posti_disponibili: new FormControl(data.posti_disponibili, Validators.required),
          has_targa: new FormControl(data.has_targa),
        });
        this._ref.markForCheck();
        //this.router.navigate(['/tipologie-veicoli']);
      },
      error: (error: any) => { 
        //this.utilsService.showLoading = false;
        this.showSpinner = false;
        if(error.status == 400) {
          this.router.navigate(['/tipologie-veicoli']);
        }
        this._ref.markForCheck();
      }
    });
  }

  onSubmit() {
    this.utilsService.showLoading = true;
    console.log(this.tipologiaForm);
    let endpoint = "api/admin/tipologie-veicoli/modifica/" + this.idTipologia;
    let postData = {
      nome: this.tipologiaForm.value.nome,
      prezzo_orario: this.tipologiaForm.value.prezzo_orario,
      prezzo_giornaliero: this.tipologiaForm.value.prezzo_giornaliero,
      posti_disponibili: this.tipologiaForm.value.posti_disponibili,
      has_targa: this.tipologiaForm.value.has_targa,
    }
    this.utilsService.httpPostWithToken(endpoint, postData).subscribe({
      next: (data: any) => { 
        this.utilsService.showLoading = false;
        this._ref.markForCheck();
        this.router.navigate(['/tipologie-veicoli']);
      },
      error: (error: any) => { 
        this.utilsService.showLoading = false;
        this._ref.markForCheck();
      }
    });
  }
}
