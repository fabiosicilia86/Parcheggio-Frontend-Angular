import { Component } from '@angular/core';
import { Grafico } from './grafico/grafico';

@Component({
  selector: 'app-dashboard',
  imports: [Grafico],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
