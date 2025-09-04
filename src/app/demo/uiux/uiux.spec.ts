import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Uiux } from './uiux';

describe('Uiux', () => {
  let component: Uiux;
  let fixture: ComponentFixture<Uiux>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Uiux]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Uiux);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
