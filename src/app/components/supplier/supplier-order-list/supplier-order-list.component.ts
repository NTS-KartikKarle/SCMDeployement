import { Component, OnInit } from '@angular/core';
import { Order } from 'src/app/models/order.model';

interface Customer {
  id: number | string;
  name: string;
  email: string;
  phone: string;

}

@Component({
  selector: 'app-supplier-order-list',
  templateUrl: './supplier-order-list.component.html',
  styleUrls: ['./supplier-order-list.component.css']
})
export class SupplierOrderListComponent implements OnInit {
  orders: Order[] = [];
  filteredOrders: Order[] = [];
  selectedStatus = '';
  customers: Customer[] = [];
  selectedCustomer: Customer | null = null;
  showCustomerModal = false;
  errorMessage = '';
ngOnInit(): void {
  const currentSupplier = JSON.parse(localStorage.getItem('currentUser') || '{}');
  if (!currentSupplier?.id) {
    this.errorMessage = 'Supplier not logged in.';
    return;
  }

  const storedOrders = localStorage.getItem('orders');
  if (storedOrders) {
    this.orders = JSON.parse(storedOrders).filter(
      (order: Order) => String(order.supplierId) === String(currentSupplier.id)
    );
  }

  this.filteredOrders = [...this.orders];

  const storedUsers = localStorage.getItem('users');
  if (storedUsers) {
    this.customers = JSON.parse(storedUsers)
      .filter((user: any) => user.role === 'CUSTOMER')
      .map((user: any) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone
      }));
  }

  console.log("Orders assigned to supplier:", this.orders);
}


filterOrders(): void {
    this.filteredOrders = this.selectedStatus
      ? this.orders.filter(order => order.status === this.getStatusNumber(this.selectedStatus))
      : [...this.orders];
  }
getStatusNumber(status: string): number {
    switch (status) {
  case 'ASSIGNED': return 2;
    case 'DELIVERED': return 3;
    default: return 4;
    }
  }
  markDelivered(orderId: number): void {
    const index = this.orders.findIndex(o => o.id === orderId);
    if (index !== -1) {
      this.orders[index].status = 3;
      this.filteredOrders = [...this.orders];

      const storedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
      const globalIndex = storedOrders.findIndex((o: any) => o.id === orderId);
      if (globalIndex !== -1) {
        storedOrders[globalIndex].status = 3;
        localStorage.setItem('orders', JSON.stringify(storedOrders));
      }
    }
  }

  viewCustomer(customerId: number): void {
    const customer = this.customers.find(c => c.id === customerId);
    if (customer) {
      this.selectedCustomer = customer;
      this.showCustomerModal = true;
    } else {
      this.errorMessage = 'Customer not found.';
    }
  }

  closeCustomerModal(): void {
    this.showCustomerModal = false;
    this.selectedCustomer = null;
  }
}
