import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: false,
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  Couter: number = 0;

  onIncrement() {
    this.Couter++;
  }

  onDecrement() {
    this.Couter--;
  }

  onReset() {
    this.Couter = 0;
  }
}
