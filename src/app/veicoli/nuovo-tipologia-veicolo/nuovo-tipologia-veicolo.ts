import { Component, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { FormGroup, ReactiveFormsModule, Validators, FormControl } from '@angular/forms';
import {FormsModule} from '@angular/forms';
import { Utils } from '../../services/utils';
import { HttpClient } from '@angular/common/http';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-nuovo-tipologia-veicolo',
  imports: [RouterLink, FormsModule, ReactiveFormsModule, MatInputModule, MatFormFieldModule, MatIconModule, MatCheckboxModule, MatButtonModule],
  templateUrl: './nuovo-tipologia-veicolo.html',
  styleUrl: './nuovo-tipologia-veicolo.css',
})
export class NuovoTipologiaVeicolo {

  tipologiaForm: FormGroup;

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
  }

  onSubmit() {
    this.utilsService.showLoading = true;
    console.log(this.tipologiaForm);
    let endpoint = "api/admin/tipologie-veicoli/nuovo";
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
