import { Component, OnInit } from '@angular/core';
import { Payment } from 'src/app/models/payment.model';
import { User } from 'src/app/models/user.model';

@Component({
  selector: 'app-admin-view-payments',
  templateUrl: './admin-view-payments.component.html',
  styleUrls: ['./admin-view-payments.component.css']
})
export class AdminViewPaymentsComponent implements OnInit {
  payments: Payment[] = [];
  filteredPayments: Payment[] = [];
  users: User[] = [];
  selectedStatusFilter: '' | 'PENDING' | 'PAID' = '';
  customerFilter: string = '';
  errorMessage = '';

  ngOnInit(): void {
    this.loadUsers();
    this.loadPayments();
    this.filterPayments();
  }

  loadUsers(): void {
    const storedUsers = localStorage.getItem('users');
    if (storedUsers) {
      try {
        this.users = JSON.parse(storedUsers);
      } catch {
        this.users = [];
      }
    }
  }

  loadPayments(): void {
    const storedPayments = localStorage.getItem('payments');
    if (storedPayments) {
      try {
        this.payments = JSON.parse(storedPayments);
      } catch {
        this.errorMessage = 'Error loading payments data.';
        this.payments = [];
      }
    } else {
      this.payments = [];
    }
  }

  filterPayments(): void {
    let filtered = [...this.payments];
    if (this.selectedStatusFilter) {
      filtered = filtered.filter(p => p.status === this.selectedStatusFilter);
    }
    if (this.customerFilter.trim()) {
      const filterLower = this.customerFilter.trim().toLowerCase();
      filtered = filtered.filter(p => {
        const user = this.users.find(u => u.id === p.customerId);
        const idMatch = p.customerId.toString() === filterLower;
        const nameMatch = user?.name.toLowerCase().includes(filterLower);
        return idMatch || nameMatch;
      });
    }
    this.filteredPayments = filtered;
  }

  getCustomerName(customerId: number): string {
    return this.users.find(u => u.id === customerId)?.name || 'Unknown';
  }

  markAsPaid(paymentId: number): void {
    const index = this.payments.findIndex(p => p.id === paymentId);
    if (index !== -1 && this.payments[index].status === 'PENDING') {
      this.payments[index].status = 'PAID';
      this.payments[index].date = new Date().toISOString();
      localStorage.setItem('payments', JSON.stringify(this.payments));
      this.filterPayments();
    }
  }
}