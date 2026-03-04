
import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard';
import { AppChartCardComponent } from './app-chart-card/app-chart-card';
import { AppStatCardComponent } from './app-stat-card/app-stat-card';
import { AppRecentListComponent } from './app-recent-list/app-recent-list';
import { Parent } from './parent/parent';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'app-chart-card', component: AppChartCardComponent },
  { path: 'app-stat-card', component: AppStatCardComponent },
  { path: 'app-recent-list', component: AppRecentListComponent },
  { path: 'parent', component: Parent },
];

