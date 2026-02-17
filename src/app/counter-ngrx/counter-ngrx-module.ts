import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CounterNgrxRoutingModule } from './counter-ngrx-routing-module';
import { CounterNgrx } from './counter-ngrx';
import { CounterValue } from './counter-value/counter-value';
import { CounterButton } from './counter-button/counter-button';
// import { StoreModule } from '@ngrx/store';
// import { counterReducer } from './store/counter.reducer';

@NgModule({
  declarations: [
    CounterNgrx,
    CounterValue,
    CounterButton
  ],
  imports: [
    CommonModule,
    CounterNgrxRoutingModule,
    // StoreModule.forFeature('counter', counterReducer)
  ]
})
export class CounterNgrxModule { }
