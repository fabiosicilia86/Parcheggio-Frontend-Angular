import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Utils } from './services/utils';
import { Loading } from './loading/loading';
import { Sidenav } from "./sidenav/sidenav";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Loading, Sidenav],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('parcheggio');

  protected localSt = localStorage;
  
  constructor(
    public utilsService: Utils
  ) {

  }

}
