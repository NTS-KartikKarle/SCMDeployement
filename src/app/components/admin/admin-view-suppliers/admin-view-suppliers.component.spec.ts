import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminViewSuppliersComponent } from './admin-view-suppliers.component';

describe('AdminViewSuppliersComponent', () => {
  let component: AdminViewSuppliersComponent;
  let fixture: ComponentFixture<AdminViewSuppliersComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminViewSuppliersComponent]
    });
    fixture = TestBed.createComponent(AdminViewSuppliersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
