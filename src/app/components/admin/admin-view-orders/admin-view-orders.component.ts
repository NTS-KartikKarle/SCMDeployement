import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Order } from 'src/app/models/order.model';
import { OrderService } from 'src/app/services/order-service.service';

@Component({
  selector: 'app-admin-view-orders',
  templateUrl: './admin-view-orders.component.html',
  styleUrls: ['./admin-view-orders.component.css']
})
export class AdminViewOrdersComponent implements OnInit {
  orders: Order[] = [];
  filteredOrders: Order[] = [];
  selectedStatus = '';

  constructor(private orderService: OrderService, private router: Router) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orders = this.orderService.getAllOrders();
    this.filteredOrders = [...this.orders];
  }



  filterByStatus(): void {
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



  viewOrder(id: number): void {
    this.router.navigate(['/admin/orders', id]);
  }

  assignOrder(id: number): void {
    this.router.navigate(['/admin/orders/assign'], { queryParams: { id } });
  }
}
