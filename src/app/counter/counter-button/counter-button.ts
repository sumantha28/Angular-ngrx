import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-counter-button',
  standalone: false,
  templateUrl: './counter-button.html',
  styleUrl: './counter-button.css',
})
export class CounterButton {
  @Output()
  incrementClicked: EventEmitter<void> = new EventEmitter<void>();

  @Output()
  decrementClicked: EventEmitter<void> = new EventEmitter<void>();  

  @Output()
  resetClicked: EventEmitter<void> = new EventEmitter<void>();

  increment() {
    this.incrementClicked.emit();
  }

  decrement() {
    this.decrementClicked.emit();
  } 

  reset() {
    this.resetClicked.emit();
  }
}
