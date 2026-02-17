import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { CounterState } from '../store/counter.state';
import { selectCount } from '../store/counter.selector';

@Component({
  selector: 'app-counter-value',
  standalone: false,
  templateUrl: './counter-value.html',
  styleUrl: './counter-value.css',
})
export class CounterValue {
  counterValue$: Observable<number>;

  constructor(private store: Store<CounterState>) {
    this.counterValue$ = this.store.select(selectCount);
  }
}
