import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: 'home', loadChildren: () => import('./home/home-module').then(m => m.HomeModule) },
  { path: 'counter', loadChildren: () => import('./counter/counter-module').then(m => m.CounterModule) },
  { path: 'cources', loadChildren: () => import('./cources/cources-module').then(m => m.CourcesModule) },
  { path: 'counter-ngrx', loadChildren: () => import('./counter-ngrx/counter-ngrx-module').then(m => m.CounterNgrxModule) }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
