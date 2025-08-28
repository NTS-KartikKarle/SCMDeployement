import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAssignOrderComponent } from './admin-assign-order.component';

describe('AdminAssignOrderComponent', () => {
  let component: AdminAssignOrderComponent;
  let fixture: ComponentFixture<AdminAssignOrderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminAssignOrderComponent]
    });
    fixture = TestBed.createComponent(AdminAssignOrderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
