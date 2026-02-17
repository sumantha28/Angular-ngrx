import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Cources } from './cources';

const routes: Routes = [
  { path: '', component: Cources }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CourcesRoutingModule { }
