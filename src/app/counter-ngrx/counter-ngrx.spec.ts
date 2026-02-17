import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CounterNgrx } from './counter-ngrx';

describe('CounterNgrx', () => {
  let component: CounterNgrx;
  let fixture: ComponentFixture<CounterNgrx>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CounterNgrx]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CounterNgrx);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
