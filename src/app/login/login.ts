import { Component, inject, Injectable, ChangeDetectorRef  } from '@angular/core';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormsModule} from '@angular/forms';
import { FormGroup, ReactiveFormsModule, Validators, FormControl } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import { Utils } from '../services/utils';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule, MatButtonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginForm: FormGroup;

  constructor(
    protected utilsService: Utils, private _http: HttpClient, private ref: ChangeDetectorRef, private router: Router
  ) {

    if(localStorage.getItem('token') != null) {
        this.router.navigate(['dashboard']);
    }
    this.loginForm = new FormGroup({
      email: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required)
    });
  }
  
  onSubmit() {
    
    this.utilsService.showLoading = true;
    this.utilsService.doLogin(this.loginForm.value.email, this.loginForm.value.password).subscribe({
      next: (data: any) => { 
        this.utilsService.showLoading = false;
        localStorage.setItem('token', data.token);
        this.router.navigate(['dashboard']);
        this.ref.markForCheck();
      },
      error: (error: any) => { 
        this.utilsService.showLoading = false;
        console.error(error);
        this.utilsService.showSnackBar(error.error.messaggi);
        this.ref.markForCheck();
      }
    });
  }

}
