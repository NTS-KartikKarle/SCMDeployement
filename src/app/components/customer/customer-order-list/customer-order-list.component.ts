import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Order } from 'src/app/models/order.model';
import { Payment } from 'src/app/models/payment.model';

interface Supplier {
  id: number | string;
  name: string;
  email: string;
  phone: string;
  address?: string; // Optional, you can add if user has it
}

@Component({
  selector: 'app-customer-order-list',
  templateUrl: './customer-order-list.component.html',
  styleUrls: ['./customer-order-list.component.css']
})
export class CustomerOrderListComponent implements OnInit {
  orders: Order[] = [];
  filteredOrders: Order[] = [];
  selectedStatus = '';
  errorMessage = '';
  showSupplierModal = false;
  selectedSupplier: Supplier | null = null;
  suppliers: Supplier[] = [];

  successMessage = '';
  constructor(private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!currentUser || !currentUser.id) {
      this.errorMessage = 'User not logged in.';
      return;
    }

    const userId = currentUser.id;
    const storedOrders = localStorage.getItem('orders');
    if (storedOrders) {
      this.orders = JSON.parse(storedOrders).filter((order: Order) => order.customerId === userId);
    }
    this.filteredOrders = [...this.orders];

    const storedUsers = localStorage.getItem('users');
    if (storedUsers) {
      this.suppliers = JSON.parse(storedUsers)
        .filter((user: any) => user.role === 'SUPPLIER')
        .map((user: any) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          address: user.address || ''
        }));
    } else {
      this.suppliers = [];
    }
  }

  filterOrders(): void {
    this.filteredOrders = this.selectedStatus
      ? this.orders.filter(order => order.status === this.getStatusNumber(this.selectedStatus))
      : [...this.orders];
  }

  getStatusNumber(status: string): number {
    switch (status) {
      case 'PENDING': return 1;
      case 'ASSIGNED': return 2;
      case 'DELIVERED': return 3;
      default: return 4; 
    }
  }

cancelOrder(orderId: number): void {
    const storedOrders = localStorage.getItem('orders');
    let orders = storedOrders ? JSON.parse(storedOrders) : [];
  
    const order = orders.find((o: any) => o.id === orderId);
  
    if (order?.status === 1) {  
      const storedProducts = localStorage.getItem('products');
      let products = storedProducts ? JSON.parse(storedProducts) : [];
      
      
      order.items.forEach((item: any) => {
        const product = products.find((p: any) => String(p.id) === String(item.productId));
        if (product) {
          product.qty += item.quantity;  
        }
      });

      
      orders = orders.filter((o: any) => o.id !== orderId);

      const storedPayments = localStorage.getItem('payments');
      let payments = storedPayments ? JSON.parse(storedPayments) : [];
      payments = payments.filter((payment: Payment) => payment.orderId !== orderId);
      localStorage.setItem('payments', JSON.stringify(payments));  

      localStorage.setItem('orders', JSON.stringify(orders));
      localStorage.setItem('products', JSON.stringify(products));


      this.errorMessage = '';
      this.successMessage = 'Order canceled successfully and product quantities restored.';

      this.filteredOrders = [...orders]; 
      this.cdr.detectChanges(); 

      setTimeout(() => {
        this.successMessage = '';
        this.cdr.detectChanges(); 
        this.router.navigate(['/customer/orders']);  
      }, 2000);
    } else {
      this.errorMessage = 'You can only cancel orders that are still pending.';
      this.successMessage = ''; 
    }
  }



  viewSupplier(supplierId: number | string | undefined): void {
    if (!supplierId) return;

    const supplier = this.suppliers.find(s => s.id.toString() === supplierId.toString());
    if (supplier) {
      this.selectedSupplier = supplier;
      this.showSupplierModal = true;
      this.errorMessage = '';
    } else {
      this.errorMessage = 'Supplier details not found.';
    }
  }

  closeSupplierModal(): void {
    this.showSupplierModal = false;
    this.selectedSupplier = null;
  }
}
