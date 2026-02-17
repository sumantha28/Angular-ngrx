import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CounterNgrx } from './counter-ngrx';

const routes: Routes = [
  { path: '', component: CounterNgrx }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CounterNgrxRoutingModule { }
