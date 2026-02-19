import { Injectable, signal, inject, ChangeDetectorRef  } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { catchError, of, tap, throwError } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class  Utils {
  
  showLoading = false;
  private _snackBar = inject(MatSnackBar);
  private _router = inject(Router);

  apiUrl = environment.apiUrl;

  constructor(private _http: HttpClient) { }

  httpGetWithToken(endpoint: string) {
    const headers = { 'Authorization': 'Bearer ' + localStorage.getItem('token') }
    return this._http.get<any>( this.apiUrl + endpoint, { headers }).pipe(
      tap(),
      catchError((error) => this.errorHandler(error))
    );
  }

  httpPostWithToken(endpoint: string, postData: any) {
    const headers = { 'Authorization': 'Bearer ' + localStorage.getItem('token') }
    return this._http.post<any>( this.apiUrl + endpoint, postData,  { headers }).pipe(
      tap(),
      catchError((error) => this.errorHandler(error))
    );
  }

  httpPostWithToken2(endpoint: string, postData: any) {
    const headers = { 'Authorization': 'Bearer ' + localStorage.getItem('token') }
    return this._http.post<any>( this.apiUrl + endpoint, postData,  { headers }).pipe(
      tap(),
      catchError((error) => this.errorHandler(error))
    );
  }

  doLogin(email: string, password: string){
    return this._http.post<any>( this.apiUrl + 'api/login', {email: email, password: password}).pipe();
  }
 
  showSnackBar(messaggi: any) {
    for(var i = 0; i < messaggi.length; i++) {
       this._snackBar.open(messaggi[i], 'Chiudi', {
        horizontalPosition: 'right',
        verticalPosition: 'top',
        duration: 2000
      });
    }
  }

  successHandler() {
    this.showLoading = false;
  }

  logout() {
    localStorage.removeItem('token');
    this._router.navigate(['login']);
  }

  errorHandler(error: any): any {
    console.error(JSON.stringify(error));
    //let errori = [];
    if(error.status == 401) {
      this.logout();
      let arr = {
        error: ["Accesso non consentito"]
      }
      throw arr;
    }
    /*if(error.status == 500) {
      errori.push("Errore di server");
    }
    else {
      errori = error.error;
    }*/
    //this.showSnackBar(errori);
    throw error;
    return throwError(() => new Error(JSON.stringify(error)));
  }

}
