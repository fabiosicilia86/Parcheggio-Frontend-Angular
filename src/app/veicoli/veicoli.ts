import { Component, inject, Injectable, ChangeDetectorRef, ViewChild, AfterViewInit } from '@angular/core';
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

export interface VeicoliData {
  /*id: string;
  nome: string;
  prezzo_orario: number;
  prezzo_giornaliero: number;
  has_targa: boolean;*/
}

@Component({
  selector: 'app-veicoli',
  imports: [MatFormFieldModule, MatInputModule, MatTableModule, MatSortModule, MatPaginatorModule, MatIconModule, MatMenuModule, MatButtonModule, RouterLink, MatProgressSpinnerModule],
  templateUrl: './veicoli.html',
  styleUrl: './veicoli.css',
})
export class Veicoli implements AfterViewInit {

  showSpinner = false;

  displayedColumns: string[] = ['id', 'nome', 'prezzo_orario', 'prezzo_giornaliero', 'has_targa', 'menu'];
  dataSourceVeicoli!: MatTableDataSource<VeicoliData>;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    protected utilsService: Utils,
    private _http: HttpClient, 
    private ref: ChangeDetectorRef, 
    private router: Router
  ) {
    this.getVeicoli();
  }

  ngAfterViewInit() {
  }

  getVeicoli() {
    //this.utilsService.showLoading = true;
    this.showSpinner = true;
    let endpoint = "api/admin/tipologie-veicoli";
    this.utilsService.httpGetWithToken(endpoint).subscribe({
      next: (data: any) => { 
        //this.utilsService.showLoading = false;
        this.showSpinner = false;
        console.log(data);
        this.dataSourceVeicoli = new MatTableDataSource(data);
        this.dataSourceVeicoli.paginator = this.paginator;
        this.dataSourceVeicoli.sort = this.sort;
        //this.ref.markForCheck();
      },
      error: (error: any) => { 
        //this.utilsService.showLoading = false;
        this.showSpinner = false;
        console.error(error);
        this.utilsService.showSnackBar(error.error.messaggi);
        this.ref.markForCheck();
      }
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSourceVeicoli.filter = filterValue.trim().toLowerCase();

    if (this.dataSourceVeicoli.paginator) {
      this.dataSourceVeicoli.paginator.firstPage();
    }
  }



}
