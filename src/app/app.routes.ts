import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { authGuard } from './guards/auth.guard';
import { Veicoli } from './veicoli/veicoli';
import { NuovoTipologiaVeicolo } from './veicoli/nuovo-tipologia-veicolo/nuovo-tipologia-veicolo';
import { ModificaTipologiaVeicolo } from './veicoli/modifica-tipologia-veicolo/modifica-tipologia-veicolo';
import { MostraTipologiaVeicolo } from './veicoli/mostra-tipologia-veicolo/mostra-tipologia-veicolo';
import { Ingresso } from './ingresso/ingresso';
import { Movimenti } from './movimenti/movimenti';

export const routes: Routes = [
    {path: '', redirectTo: 'login', pathMatch: 'full'},
    {path: 'login', component: Login},
    {path: 'dashboard', component: Dashboard, canActivate: [authGuard]},
    {path: 'tipologie-veicoli', component: Veicoli, canActivate: [authGuard]},
    {path: 'tipologie-veicoli/nuovo', component: NuovoTipologiaVeicolo, canActivate: [authGuard]},
    {path: 'tipologie-veicoli/modifica/:id', component: ModificaTipologiaVeicolo, canActivate: [authGuard]},
    {path: 'tipologie-veicoli/mostra/:id', component: MostraTipologiaVeicolo, canActivate: [authGuard]},
    {path: 'ingresso', component: Ingresso, canActivate: [authGuard]},
    {path: 'movimenti', component: Movimenti, canActivate: [authGuard]},
    {path: '**', redirectTo: 'dashboard'}
];
