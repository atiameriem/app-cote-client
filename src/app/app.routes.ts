
import { Routes } from '@angular/router';
import { Home } from './core/home/home';
import { NotFound } from './core/not-found/not-found';

export const routes: Routes = [

  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: 'home', component: Home },

  // Eager Loading
  // { path: 'conferences', component: ConferenceList },

  // Lazy Loading avec loadComponent un seul composant
  // { path: 'conferences', loadComponent: () => import('./features/conferences/conference-list/conference-list').then(m => m.ConferenceList) },

  // Lazy Loading avec loadChildren une liste des routes afin de continuer la navigation suivant les path importés
  {
    path: 'conferences',
    loadChildren: () =>
      import('./features/conferences/conferences.routes')
        .then(m => m.routes)
  },

  { path: '**', component: NotFound }

];
