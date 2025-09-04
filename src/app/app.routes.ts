import { Routes } from '@angular/router';
import { ShellLayout } from './layout/shell-layout/shell-layout';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
  {
    path: 'demo',
    component: ShellLayout,
    loadChildren: () => import('./demo/demo-module').then((m) => m.DemoModule),
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login-module').then((m) => m.LoginModule),
  },
];
