import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShellLayoutHeader } from './shell-layout-header';

describe('ShellLayoutHeader', () => {
  let component: ShellLayoutHeader;
  let fixture: ComponentFixture<ShellLayoutHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShellLayoutHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShellLayoutHeader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
