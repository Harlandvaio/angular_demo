import { Routes } from '@angular/router';
import { ShellLayout } from './layout/shell-layout/shell-layout';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/demo',
        pathMatch: 'full'
    },
    {
        path: 'demo',
        component: ShellLayout,
        loadChildren: () => import('./demo/demo-module').then(m => m.DemoModule)
    }
];