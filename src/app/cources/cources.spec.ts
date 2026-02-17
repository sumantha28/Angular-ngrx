import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cources } from './cources';

describe('Cources', () => {
  let component: Cources;
  let fixture: ComponentFixture<Cources>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Cources]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cources);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
