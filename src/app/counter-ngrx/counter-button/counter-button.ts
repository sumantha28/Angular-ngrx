import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { CounterState } from '../store/counter.state';
import { decrement, increment, reset } from '../store/counter.action';

@Component({
  selector: 'app-counter-button',
  standalone: false,
  templateUrl: './counter-button.html',
  styleUrl: './counter-button.css',
})
export class CounterButton {

  constructor(private store: Store<CounterState>) { }
  increment() {
    this.store.dispatch(increment());
  }

  decrement() {
    this.store.dispatch(decrement());
  } 

  reset() {
    this.store.dispatch(reset());
  }
}
