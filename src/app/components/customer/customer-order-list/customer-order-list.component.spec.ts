import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerOrderListComponent } from './customer-order-list.component';

describe('CustomerOrderListComponent', () => {
  let component: CustomerOrderListComponent;
  let fixture: ComponentFixture<CustomerOrderListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CustomerOrderListComponent]
    });
    fixture = TestBed.createComponent(CustomerOrderListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
