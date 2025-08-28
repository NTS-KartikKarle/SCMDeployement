import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { HandleRequestsComponent } from './components/admin/handle-requests/handle-requests.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AdminDashboardComponent } from './components/admin/admin-dashboard/admin-dashboard.component';

import { AdminLayoutComponent } from './Layouts/admin-layout/admin-layout.component';
import { CustomerLayoutComponent } from './Layouts/customer-layout/customer-layout.component';
import { SupplierLayoutComponent } from './Layouts/supplier-layout/supplier-layout.component';
import { AdminViewCustomersComponent } from './components/admin/admin-view-customers/admin-view-customers.component';
import { AdminViewSuppliersComponent } from './components/admin/admin-view-suppliers/admin-view-suppliers.component';
import { AdminViewProductsComponent } from './components/admin/admin-view-products/admin-view-products.component';
import { AdminAddProductComponent } from './components/admin/admin-add-product/admin-add-product.component';
import { AdminUpdateProductComponent } from './components/admin/admin-update-product/admin-update-product.component';
import { AdminViewOrdersComponent } from './components/admin/admin-view-orders/admin-view-orders.component';
import { AdminAssignOrderComponent } from './components/admin/admin-assign-order/admin-assign-order.component';
import { AdminOrderDetailsComponent } from './components/admin/admin-order-details/admin-order-details.component';
import { AdminViewPaymentsComponent } from './components/admin/admin-view-payments/admin-view-payments.component';
import { CustomerProfileComponent } from './components/customer/customer-profile/customer-profile.component';
import { CustomerOrderListComponent } from './components/customer/customer-order-list/customer-order-list.component';

import { CustomerPaymentHistoryComponent } from './components/customer/customer-payment-history/customer-payment-history.component';
import { CustomerProductListComponent } from './components/customer/customer-product-list/customer-product-list.component';
import { SupplierProfileComponent } from './components/supplier/supplier-profile/supplier-profile.component';
import { SupplierOrderListComponent } from './components/supplier/supplier-order-list/supplier-order-list.component';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CloudComponent } from './cloud/cloud.component';
import { LoginSignupCloudComponent } from './cloud/login-signup-cloud/login-signup-cloud.component';
import { OrderStatusPipe } from './pipes/order-status.pipe';


@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    SignupComponent,
    HandleRequestsComponent,
    AdminDashboardComponent,
    
   
    AdminLayoutComponent,
    CustomerLayoutComponent,
    SupplierLayoutComponent,
    AdminViewCustomersComponent,
    AdminViewSuppliersComponent,
    AdminViewProductsComponent,
    AdminAddProductComponent,
    AdminUpdateProductComponent,
    AdminViewOrdersComponent,
    AdminAssignOrderComponent,
    AdminOrderDetailsComponent,
    AdminViewPaymentsComponent,
    CustomerProfileComponent,
    CustomerOrderListComponent,
    
    CustomerPaymentHistoryComponent,
    
    CustomerProductListComponent,
    SupplierProfileComponent,
    SupplierOrderListComponent,
    CloudComponent,
    LoginSignupCloudComponent,
    OrderStatusPipe
    
  ],
  imports: [
    BrowserModule,

     ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    CommonModule,
    MatToolbarModule,
    MatIconModule,
    BrowserAnimationsModule,    AppRoutingModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
