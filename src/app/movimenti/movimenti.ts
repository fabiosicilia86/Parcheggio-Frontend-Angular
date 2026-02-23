import { Component, inject, Injectable, ChangeDetectorRef, ViewChild, AfterViewInit, model, signal } from '@angular/core';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormsModule} from '@angular/forms';
import { FormGroup, ReactiveFormsModule, Validators, FormControl } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import { Utils } from '../services/utils';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatSort, MatSortModule} from '@angular/material/sort';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {MatIconModule} from '@angular/material/icon';
import {MatMenuModule} from '@angular/material/menu';
import {ProgressSpinnerMode, MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MAT_DIALOG_DATA, MatDialog, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatSelectModule} from '@angular/material/select';

export interface MovimentoData {
  /*id: number;
  tipologia_tariffa: string;
  data_ingresso: Date;
  data_uscita: Date;
  prezzo_pagato: number;
  prezzo_tipologia_tariffa: number;
  pagato: boolean;
  targa: string;
  veicolo: Veicolo*/
}

export interface Veicolo {
  id: number;
  targa: string;
  tipologia: Tipologia
}

export interface Tipologia {
  id: number;
  nome: string;
}

@Component({
  selector: 'app-movimenti',
  imports: [MatFormFieldModule, MatInputModule, MatTableModule, MatSortModule, MatPaginatorModule,
     MatIconModule, MatMenuModule, MatButtonModule, MatProgressSpinnerModule, RouterLink, CommonModule, MatCardModule, 
    ReactiveFormsModule, MatSelectModule, FormsModule],
  templateUrl: './movimenti.html',
  styleUrl: './movimenti.css',
})
export class Movimenti {

  movimentoSelezionato: any = signal('');
  showSpinner = false;
  filtriDate: FormGroup;
  dialog = inject(MatDialog);

  altriFiltri = {
    veicoliInParcheggio: '-1',
    ingressiPagati: '-1'
  }

  displayedColumns: string[] = ['id', 'targa', 'nome_tipologia', 'data_ingresso', 'data_uscita', 'tipologia_tariffa', 'prezzo_pagato',
     'prezzo_tipologia_tariffa', 'pagato', 'menu'
  ];
  movimentiServer: any;
  dataSourceMovimenti!: MatTableDataSource<MovimentoData>;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  openDialog(movimento: any): void {
    this.movimentoSelezionato = movimento;
    const dialogRef = this.dialog.open(DialogSetUscita, { data: { movimento: this.movimentoSelezionato }, width: "80%", height: "80%", maxWidth: '100%'});

    dialogRef.afterClosed().subscribe(result => {
      console.log(result);
      if(result !== undefined) {
        this.dataSourceMovimenti.data.forEach((element: any) => {
          if(result.id == element.id) {
            element.pagato = result.pagato;
            element.data_uscita = result.data_uscita;
            element.prezzo_pagato = result.prezzo;
            this.ref.markForCheck();
          }
        });
        this.movimentiServer.forEach((element: any) => {
          if(result.id == element.id) {
            element.pagato = result.pagato;
            element.data_uscita = result.data_uscita;
            element.prezzo_pagato = result.prezzo;
            this.ref.markForCheck();
          }
        });
        this.filtraVeicoliClient();
      }
    });
  }

  constructor(
    protected utilsService: Utils,
    private _http: HttpClient, 
    private ref: ChangeDetectorRef, 
    private router: Router
  ) {

    let data_inizio = new Date();
    data_inizio.setDate(1);
    data_inizio.setHours(0);
    data_inizio.setMinutes(0);
    data_inizio.setSeconds(0);

    let data_fine = new Date();
    data_fine.setHours(23);
    data_fine.setMinutes(59);
    data_fine.setSeconds(59);

    this.filtriDate = new FormGroup({
      data_inizio: new FormControl(this.getDateString(data_inizio), Validators.required),
      data_fine: new FormControl(this.getDateString(data_fine), Validators.required)
    });
    this.getMovimenti();
  }

  getMovimenti() {
    //this.utilsService.showLoading = true;
    this.showSpinner = true;
    const params = new URLSearchParams({
      data_inizio: this.filtriDate.value.data_inizio,
      data_fine: this.filtriDate.value.data_fine
    });
    //console.log(params.toString());
    let endpoint = "api/admin/movimenti/lista?" + params.toString();
    this.utilsService.httpGetWithToken(endpoint).subscribe({
      next: (data: any) => { 
        //this.utilsService.showLoading = false;
        //console.log(data);
        this.movimentiServer = data;
        this.filtraVeicoliClient();
        //this.dataSourceMovimenti = new MatTableDataSource(movimenti);
        this.dataSourceMovimenti.paginator = this.paginator;
        this.dataSourceMovimenti.sort = this.sort;
        this.showSpinner = false;

        this.dataSourceMovimenti.filterPredicate = (data: any, filter) => {
          const dataStr = JSON.stringify(data).toLowerCase();
          return dataStr.indexOf(filter) != -1; 
        }
        //this.ref.markForCheck();
      },
      error: (error: any) => { 
        this.showSpinner = false;
        console.error(error);
        this.utilsService.showSnackBar(error.error);
        this.ref.markForCheck();
      }
    });
  }

  getDateString(date: Date) {
    //const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-based
    const day = String(date.getDate()).padStart(2, '0');

    const hour = String(date.getHours()).padStart(2, '0');
    const minute = String(date.getMinutes()).padStart(2, '0');
    const second = String(date.getSeconds()).padStart(2, '0');
            
    const strDate = year + "-" + month + "-" + day + " " + hour + ":" + minute;
    return strDate;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSourceMovimenti.filter = filterValue.trim().toLowerCase();

    if (this.dataSourceMovimenti.paginator) {
      this.dataSourceMovimenti.paginator.firstPage();
    }
  }

  filtraVeicoliClient() {
    console.log("entrato");
    let filtrati = this.movimentiServer.filter((movimento: any) => {

      let visualizzaVeicolo = true;
      let visualizzaPagato = true;

      if(this.altriFiltri.ingressiPagati != '-1' || this.altriFiltri.veicoliInParcheggio != '-1') {
        if(this.altriFiltri.ingressiPagati != '-1') {
          let pagato = (this.altriFiltri.ingressiPagati == 'pagati') ? true : false;
          if(movimento.pagato != pagato) {
            visualizzaVeicolo = false;
          }
        }
        if(this.altriFiltri.veicoliInParcheggio != '-1') {
          let inParcheggio = (this.altriFiltri.veicoliInParcheggio == 'parcheggio') ? true : false;
          if(inParcheggio == true) {
            if(movimento.data_uscita != null) {
              visualizzaPagato = false;
            }
          }
          if(inParcheggio == false) {
            if(movimento.data_uscita == null) {              
              visualizzaPagato = false;
            }
          }
        }
      }
    
      if(visualizzaVeicolo == true && visualizzaPagato == true) {
        return movimento;
      }
    });
    this.dataSourceMovimenti = new MatTableDataSource(filtrati);
    this.dataSourceMovimenti.paginator = this.paginator;
    this.dataSourceMovimenti.sort = this.sort;
    this.dataSourceMovimenti.filterPredicate = (data: any, filter) => {
      const dataStr = JSON.stringify(data).toLowerCase();
      return dataStr.indexOf(filter) != -1; 
    }
  }

}

export interface DialogData {
  movimento: any;
}

@Component({
  selector: 'dialog-set-uscita',
  templateUrl: 'dialog.html',
  imports: [
    MatFormFieldModule, MatInputModule, FormsModule, MatButtonModule, MatDialogTitle, MatDialogContent, MatDialogActions,
    CommonModule, MatInputModule, MatMenuModule, MatButtonModule, ReactiveFormsModule, MatCheckboxModule
  ],
})
export class DialogSetUscita {
  readonly dialogRef = inject(MatDialogRef<DialogSetUscita>);
  readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  formData: FormGroup;

  constructor(
    protected utilsService: Utils,
    private _http: HttpClient, 
    private ref: ChangeDetectorRef
  ) {
    let data_uscita = this.data.movimento.data_uscita ? new Date(this.data.movimento.data_uscita) : new Date()
    this.formData = new FormGroup({
      prezzo: new FormControl(this.data.movimento.prezzo_pagato, Validators.required),
      data_uscita: new FormControl(this.getDateString(data_uscita), Validators.required),
      pagato: new FormControl(this.data.movimento.pagato)
    });
  }

  closeDialog(): void {
    this.dialogRef.close();
  }

  submit() {
    let params = {
      id: this.data.movimento.id,
      prezzo: this.formData.value.prezzo,
      data_uscita: this.formData.value.data_uscita,
      pagato: this.formData.value.pagato
    };
    //console.log(params.toString());
    let endpoint = "api/admin/movimenti/uscita/" + this.data.movimento.id;
    this.utilsService.httpPostWithToken(endpoint, params).subscribe({
      next: (data: any) => {
        this.dialogRef.close(params);
        //this.ref.markForCheck();
      },
      error: (error: any) => { 
        //console.error(error);
        this.utilsService.showSnackBar(error.error);
        this.ref.markForCheck();
      }
    });
  }

  calcolaPrezzo() {
    const params = new URLSearchParams({
      data_uscita: this.formData.value.data_uscita
    });
    //console.log(params.toString());
    let endpoint = "api/admin/movimenti/uscita/calcola-prezzo/" + this.data.movimento.id + "?" + params.toString();
    this.utilsService.httpGetWithToken(endpoint).subscribe({
      next: (data: any) => {
        this.formData.patchValue({prezzo: data.prezzo});
        //this.ref.markForCheck();
      },
      error: (error: any) => { 
        //console.error(error);
        this.utilsService.showSnackBar(error.error);
        this.ref.markForCheck();
      }
    });
  }

  getDateString(date: Date) {
    //const date = new Date();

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
