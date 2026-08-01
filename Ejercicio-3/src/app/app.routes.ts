import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '/actividades',
    redirectTo: 'actividades',
    pathMatch: 'full',
  },
  {
    path: '',
    redirectTo: 'actividades',
    pathMatch: 'full',
  },
    {
    path: '**',
    redirectTo: 'actividades',
  },

];
