import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-admin-view-suppliers',
  templateUrl: './admin-view-suppliers.component.html',
  styleUrls: ['./admin-view-suppliers.component.css']
})

export class AdminViewSuppliersComponent implements OnInit {
  suppliers: User[] = [];
  allSuppliers: User[] = [];
  successMessage = '';
  errorMessage = '';
  filterId: string = '';
  filterName: string = '';

  showDeleteModal: boolean = false;
  supplierIdToDelete: number | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.loadSuppliers();
  }

  loadSuppliers() {
    const users = this.authService.getAllUsers();
    this.allSuppliers = users.filter(u => u.role === 'SUPPLIER');
    this.suppliers = [...this.allSuppliers];
  }

  openDeleteModal(id: number) {
    this.supplierIdToDelete = id;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.supplierIdToDelete = null;
    this.showDeleteModal = false;
  }

  confirmDelete() {
    if (this.supplierIdToDelete == null) return;

    this.authService.deleteUser(this.supplierIdToDelete);

    const storedOrders = localStorage.getItem('orders');
    if (storedOrders) {
      let orders = JSON.parse(storedOrders);
      orders = orders.map((order: any) => {
        if (String(order.supplierId) === String(this.supplierIdToDelete)) {
          return { ...order, supplierId: undefined, status: 1 };
        }
        return order;
      });
      localStorage.setItem('orders', JSON.stringify(orders));
    }

    this.successMessage = 'Supplier deleted successfully, and related orders were updated.';
    this.loadSuppliers();

    this.closeDeleteModal();
  }

  applyFilter(): void {
    const idFilter = this.filterId.trim().toLowerCase();
    const nameFilter = this.filterName.trim().toLowerCase();

    this.suppliers = this.allSuppliers.filter(s =>
      (!idFilter || String(s.id).toLowerCase().includes(idFilter)) &&
      (!nameFilter || s.name.toLowerCase().includes(nameFilter))
    );
  }
}
