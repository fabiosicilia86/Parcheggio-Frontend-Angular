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
  selector: 'app-mostra-tipologia-veicolo',
  imports: [RouterLink, FormsModule, ReactiveFormsModule, MatInputModule, MatFormFieldModule, MatIconModule, MatCheckboxModule, MatButtonModule, MatProgressSpinnerModule],
  templateUrl: './mostra-tipologia-veicolo.html',
  styleUrl: './mostra-tipologia-veicolo.css',
})
export class MostraTipologiaVeicolo {
  
  showSpinner = true;
  private activatedRoute = inject(ActivatedRoute);
  idTipologia = null;
  tipologia = {
    id: '',
    nome: '',
    prezzo_orario: '',
    prezzo_giornaliero: '',
    posti_disponibili: '',
    has_targa: false
  };

  constructor(
    protected utilsService: Utils, private _http: HttpClient, private router: Router, private _ref: ChangeDetectorRef
  ) {
    this.activatedRoute.params.subscribe((params) => {
      this.idTipologia = params['id'];
      this.getTipologia();
    });
  }

  getTipologia() {
    //this.utilsService.showLoading = true;
    this.showSpinner = true;
    let endpoint = "api/admin/tipologie-veicoli/get/" + this.idTipologia;
    this.utilsService.httpGetWithToken(endpoint).subscribe({
      next: (data: any) => { 
        //this.utilsService.showLoading = false;
        this.showSpinner = false;
        this.tipologia = data;
        this._ref.markForCheck();
      },
      error: (error: any) => { 
        this.showSpinner = false;
        if(error.status == 400) {
          this.router.navigate(['/tipologie-veicoli']);
        }
        this._ref.markForCheck();
      }
    });
  }
}
