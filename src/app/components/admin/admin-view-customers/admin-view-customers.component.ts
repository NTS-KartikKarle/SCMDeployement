import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { User } from 'src/app/models/user.model';

@Component({
  selector: 'app-admin-view-customers',
  templateUrl: './admin-view-customers.component.html',
  styleUrls: ['./admin-view-customers.component.css']
})

export class AdminViewCustomersComponent implements OnInit {
  customers: User[] = [];
  allCustomers: User[] = [];
  errorMessage = '';
  successMessage = '';
  filterId: string = '';
  filterName: string = '';

  showDeleteModal: boolean = false;
  customerIdToDelete: number | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.fetchCustomers();
  }

  fetchCustomers() {
    const allUsers = this.authService.getAllUsers();
    this.allCustomers = allUsers.filter(user => user.role === 'CUSTOMER');
    this.customers = [...this.allCustomers];
  }

  openDeleteModal(id: number) {
    this.customerIdToDelete = id;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.customerIdToDelete = null;
    this.showDeleteModal = false;
  }

confirmDelete() {
  if (this.customerIdToDelete == null) return;

  const storedOrders = localStorage.getItem('orders');
  let orders = storedOrders ? JSON.parse(storedOrders) : [];

  const customerOrders = orders.filter((order: any) => String(order.customerId) === String(this.customerIdToDelete));

  const hasAssignedOrder = customerOrders.some((order: any) => order.status === 2);

  if (hasAssignedOrder) {
    this.errorMessage = 'Cannot delete: Customer has some orders which are already shipped for delivery.';
    this.successMessage = '';
    this.closeDeleteModal();
    return;  
  }

  const storedProducts = localStorage.getItem('products');
  let products = storedProducts ? JSON.parse(storedProducts) : [];

  customerOrders.forEach((order: any) => {
    if (order.status === 1) {
      order.items.forEach((item: any) => {
        const product = products.find((p: any) => String(p.id) === String(item.productId));
        if (product) {
          product.qty += item.quantity;
        }
      });
    }
  });

  orders = orders.filter((order: any) => String(order.customerId) !== String(this.customerIdToDelete));

  localStorage.setItem('orders', JSON.stringify(orders));
  localStorage.setItem('products', JSON.stringify(products));

  this.authService.deleteUser(this.customerIdToDelete);

  this.successMessage = 'Customer and related orders deleted successfully.';
  this.errorMessage = '';

  this.fetchCustomers();

  this.closeDeleteModal();
}

  applyFilter(): void {
    const idFilter = this.filterId.trim().toLowerCase();
    const nameFilter = this.filterName.trim().toLowerCase();

    this.customers = this.allCustomers.filter(c =>
      (!idFilter || String(c.id).toLowerCase().includes(idFilter)) &&
      (!nameFilter || c.name.toLowerCase().includes(nameFilter))
    );
  }
}
