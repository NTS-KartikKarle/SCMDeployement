import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Order } from 'src/app/models/order.model';
import { User } from 'src/app/models/user.model';
import { OrderService } from 'src/app/services/order-service.service';
@Component({
  selector: 'app-admin-assign-order',
  templateUrl: './admin-assign-order.component.html',
  styleUrls: ['./admin-assign-order.component.css']
})
export class AdminAssignOrderComponent implements OnInit {
  order!: Order;
  suppliers: User[] = [];
  selectedSupplierId: number = 0;

  constructor(private route: ActivatedRoute, private orderService: OrderService, private router: Router) {}

  ngOnInit(): void {
    const orderId = +this.route.snapshot.queryParamMap.get('id')!;
    this.order = this.orderService.getOrderById(orderId)!;

    const allUsers = JSON.parse(localStorage.getItem('users') || '[]') as User[];
    this.suppliers = allUsers.filter(u => u.role === 'SUPPLIER');
  }

  assignSupplier() {
    if (!this.selectedSupplierId) return;
    this.orderService.assignSupplier(this.order.id, this.selectedSupplierId);
    this.router.navigate(['/admin/orders']);
  }
  cancelAssignment(): void {
    this.router.navigate(['/admin/orders']);
  }
}