import { Injectable } from '@angular/core';
import { Order } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private orderKey = 'orders';

  getAllOrders(): Order[] {
    return JSON.parse(localStorage.getItem(this.orderKey) || '[]');
  }

  getOrderById(id: number): Order | undefined {
    return this.getAllOrders().find(order => order.id === id);
  }

  saveOrders(orders: Order[]): void {
    localStorage.setItem(this.orderKey, JSON.stringify(orders));
  }



  assignSupplier(orderId: number, supplierId: number): void {
    const orders = this.getAllOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.supplierId = supplierId;
      order.status = 2;
      this.saveOrders(orders);
    }
  }


}
