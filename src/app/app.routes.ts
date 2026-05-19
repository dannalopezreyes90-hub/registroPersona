import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'pages/registro',
    pathMatch: 'full',
  },
  {
    path: 'pages/registro',
    loadComponent: () =>
      import('./pages/registro/registro.page').then(
        (m) => m.RegistroPage
      ),
  },
];
