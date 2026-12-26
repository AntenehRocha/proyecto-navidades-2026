import { Routes } from '@angular/router';
import { registro } from './registro/registro.component';
import { Dashboard } from './dashboard/dashboard';
import { Login } from './login/login';
import { authGuard } from './auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'registro',
    pathMatch: 'full',
  },
  {
    path: 'registro',
    component: registro,
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
  },
  {
    path: 'login',
    component: Login,
  },
];
