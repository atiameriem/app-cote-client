
import { Routes } from '@angular/router';

export const routes: Routes = [

  // Liste des conférences
  {
    path: '',
    loadComponent: () =>
      import('./conference-list/conference-list')
        .then(m => m.ConferenceList)
  },

  // Détails d'une conférence
  {
    path: ':id',
    loadComponent: () =>
      import('./conf-deatails/conf-deatails')
        .then(m => m.ConfDeatails)
  }

];
