import { Routes } from '@angular/router';
import { Welcome } from './welcome/welcome';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
  {
    path: '',
    title: 'App Home Page',
    children: [
      {
        path: 'welcome',
        title: 'Welcome',
        component: Welcome,
      },
      {
        path: 'dashboard',
        title: 'Dashboard',
        component: DashboardComponent,
      },
    ],
  },
];
