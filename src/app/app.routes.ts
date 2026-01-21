import { importProvidersFrom } from '@angular/core';
import { provideRouter, RouterModule, Routes } from '@angular/router';
import { Ledger } from './features/ledger/ledger';

export const routes: Routes = [
    { path: '', redirectTo: 'ledger/earthy-escape', pathMatch: 'full' },
    { path: 'ledger/:propertyId', component: Ledger }
];

export const appRoutingProviders = [
    provideRouter(routes)
];
