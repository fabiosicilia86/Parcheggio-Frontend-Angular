import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Ingresso {

  step: string = "checkTarga";

  targa: string = "";

  veicolo = {
    id: '',
    tipologia: {
      nome: '',
      prezzo_orario: '',
      prezzo_giornaliero: ''
    }
  };

  tipologiaPagamento: string = "";
  
}
