import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SignupComponent } from './components/signup/signup.component';
import { LoginComponent } from './components/login/login.component';
import { HandleRequestsComponent } from './components/admin/handle-requests/handle-requests.component';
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
import { AdminOrderDetailsComponent } from './components/admin/admin-order-details/admin-order-details.component';
import { AdminAssignOrderComponent } from './components/admin/admin-assign-order/admin-assign-order.component';
import { AdminViewPaymentsComponent } from './components/admin/admin-view-payments/admin-view-payments.component';
import { CustomerProfileComponent } from './components/customer/customer-profile/customer-profile.component';
import { CustomerOrderListComponent } from './components/customer/customer-order-list/customer-order-list.component';

import { CustomerPaymentHistoryComponent } from './components/customer/customer-payment-history/customer-payment-history.component';

import { CustomerProductListComponent } from './components/customer/customer-product-list/customer-product-list.component';
import { SupplierProfileComponent } from './components/supplier/supplier-profile/supplier-profile.component';
import { SupplierOrderListComponent } from './components/supplier/supplier-order-list/supplier-order-list.component';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';




const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'signup', component: SignupComponent },
  { path: 'login', component: LoginComponent },

  {
    path: 'admin',
    canActivate: [AuthGuard, RoleGuard],
  data: { expectedRole: 'ADMIN' },
    component: AdminLayoutComponent,
    children: [
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'customers', component: AdminViewCustomersComponent },
      { path: 'suppliers', component: AdminViewSuppliersComponent },
      { path: 'products', component: AdminViewProductsComponent },
      { path: 'products/add', component: AdminAddProductComponent },
      { path: 'products/update/:id', component: AdminUpdateProductComponent },
      { path: 'orders', component: AdminViewOrdersComponent },
      { path: 'orders/assign', component: AdminAssignOrderComponent },
      { path: 'orders/:id', component: AdminOrderDetailsComponent },
      { path: 'payments', component: AdminViewPaymentsComponent },
      { path: 'requests', component: HandleRequestsComponent }
    ]
  },

  {
    path: 'customer',
    canActivate: [AuthGuard, RoleGuard],
  data: { expectedRole: 'CUSTOMER' },
    component: CustomerLayoutComponent,
    children: [
      
      { path: 'profile', component: CustomerProfileComponent },
      { path: 'orders', component: CustomerOrderListComponent },
      { path: 'payments', component: CustomerPaymentHistoryComponent },
      { path: 'products', component: CustomerProductListComponent }
    ]
  },

  {
    path: 'supplier',
    canActivate: [AuthGuard, RoleGuard],
  data: { expectedRole: 'SUPPLIER' },
    component: SupplierLayoutComponent,
    children: [

      { path: 'profile', component: SupplierProfileComponent },
      { path: 'orders', component: SupplierOrderListComponent },

    ]
  },

  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
