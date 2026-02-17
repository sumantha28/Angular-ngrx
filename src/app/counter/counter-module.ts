import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CounterRoutingModule } from './counter-routing-module';
import { Counter } from './counter';
import { CounterValue } from './counter-value/counter-value';
import { CounterButton } from './counter-button/counter-button';


@NgModule({
  declarations: [Counter, CounterValue, CounterButton],
  imports: [
    CommonModule,
    CounterRoutingModule
  ]
})
export class CounterModule { }
