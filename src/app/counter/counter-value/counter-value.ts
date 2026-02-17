import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-counter-value',
  standalone: false,
  templateUrl: './counter-value.html',
  styleUrl: './counter-value.css',
})
export class CounterValue {
  @Input()
  counterValue: number = 0;
}
