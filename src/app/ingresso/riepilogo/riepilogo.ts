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
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-riepilogo-veicolo-ingresso',
  imports: [MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule, MatProgressSpinnerModule, MatSelectModule, FormsModule, ReactiveFormsModule],
  templateUrl: './riepilogo.html',
  styleUrl: './riepilogo.css',
})
export class Riepilogo {
  
  form: FormGroup;

  constructor(public ingressoService: ingressoServiceExt, private utilsService: Utils, private ref: ChangeDetectorRef, private router: Router) {
    let data_ingresso = this.getDateNow();
    //console.log(data_ingresso);
    this.form = new FormGroup({
      data_ingresso: new FormControl(data_ingresso, Validators.required),
      tipologia_tariffa: new FormControl('', Validators.required)
    });
  }

  submit() {
    this.utilsService.showLoading = true;
    let endpoint = "api/admin/ingresso/crea";
    let postData = {
      veicolo_id: this.ingressoService.veicolo.id,
      data_ingresso: this.form.value.data_ingresso,
      tipologia_tariffa: this.form.value.tipologia_tariffa
    }
    console.log(postData);
    this.utilsService.httpPostWithToken2(endpoint, postData).subscribe({
      next: (data: any) => {
        this.utilsService.showLoading = false;
        this.utilsService.showSnackBar(['Ingresso creato correttamente']);
        this.ref.markForCheck();
        this.router.navigate(['/movimenti']);
      },
      error: (error: any) => {
        this.utilsService.showLoading = false;
        this.utilsService.showSnackBar(error.error);
        this.ref.markForCheck();
      }
    });
  }

  getDateNow() {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-based
    const day = String(date.getDate()).padStart(2, '0');

    const hour = String(date.getHours()).padStart(2, '0');
    const minute = String(date.getMinutes()).padStart(2, '0');
    const second = String(date.getSeconds()).padStart(2, '0');
            
    const strDate = year + "-" + month + "-" + day + " " + hour + ":" + minute;
    return strDate;
  }

}
