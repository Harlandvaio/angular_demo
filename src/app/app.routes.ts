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
  {
    path: 'demo2',
    component: ShellLayout,
    loadChildren: () => import('./demo2/demo2-module').then((m) => m.Demo2Module),
  },
  {
    path: 'report-page',
    component: ShellLayout,
    loadChildren: () => import('./report-page/report-page-module').then((m) => m.ReportPageModule),
  },
];
