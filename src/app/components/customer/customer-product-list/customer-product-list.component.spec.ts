import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerProductListComponent } from './customer-product-list.component';

describe('CustomerProductListComponent', () => {
  let component: CustomerProductListComponent;
  let fixture: ComponentFixture<CustomerProductListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CustomerProductListComponent]
    });
    fixture = TestBed.createComponent(CustomerProductListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
