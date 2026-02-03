import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'calculator',
    pathMatch: 'full'
  },
  {
    path: 'calculator',
    loadComponent: () => import('./pages/calculator/calculator.component')
      .then(m => m.CalculatorComponent)
  },

];