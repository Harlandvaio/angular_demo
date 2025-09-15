import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddStoreDialog } from './add-store-dialog';

describe('AddStoreDialog', () => {
  let component: AddStoreDialog;
  let fixture: ComponentFixture<AddStoreDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddStoreDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddStoreDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
