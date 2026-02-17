import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CourcesRoutingModule } from './cources-routing-module';
import { Cources } from './cources';


@NgModule({
  declarations: [Cources],
  imports: [
    CommonModule,
    CourcesRoutingModule
  ]
})
export class CourcesModule { }
