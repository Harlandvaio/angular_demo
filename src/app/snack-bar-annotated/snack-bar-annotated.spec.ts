import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SnackBarAnnotated } from './snack-bar-annotated';

describe('SnackBarAnnotated', () => {
  let component: SnackBarAnnotated;
  let fixture: ComponentFixture<SnackBarAnnotated>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SnackBarAnnotated]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SnackBarAnnotated);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
