import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Order } from 'src/app/models/order.model';
import { Payment } from 'src/app/models/payment.model';

@Component({
  selector: 'app-customer-payment-history',
  templateUrl: './customer-payment-history.component.html',
  styleUrls: ['./customer-payment-history.component.css']
})
export class CustomerPaymentHistoryComponent implements OnInit {

  payments: Payment[] = [];
  filteredPayments: Payment[] = [];
  selectedFilter = '';
  errorMessage = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!currentUser?.id) {
      this.errorMessage = 'User not logged in.';
      return;
    }

    const allPayments: Payment[] = JSON.parse(localStorage.getItem('payments') || '[]');
    this.payments = allPayments.filter(p => p.customerId === currentUser.id);
    this.filteredPayments = [...this.payments];
  }

  filterPayments(): void {
    this.filteredPayments = this.selectedFilter
      ? this.payments.filter(p => p.status === this.selectedFilter)
      : [...this.payments];
  }

  markAsPaid(paymentId: number): void {
    const payments: Payment[] = JSON.parse(localStorage.getItem('payments') || '[]');
    const paymentIndex = payments.findIndex(p => p.id === paymentId);
    if (paymentIndex === -1) {
      this.errorMessage = 'Payment not found.';
      return;
    }

    if (payments[paymentIndex].status === 'PAID') {
      this.errorMessage = 'Payment already completed.';
      return;
    }

    payments[paymentIndex].status = 'PAID';
    payments[paymentIndex].date = new Date().toISOString();
    localStorage.setItem('payments', JSON.stringify(payments));

    const orders: Order[] = JSON.parse(localStorage.getItem('orders') || '[]');
    const orderIndex = orders.findIndex(o => o.id === payments[paymentIndex].orderId);
    if (orderIndex !== -1) {
      orders[orderIndex].paymentStatus = 'PAID';
      localStorage.setItem('orders', JSON.stringify(orders));
    }

    this.payments = payments.filter(p => p.customerId === payments[paymentIndex].customerId);
    this.filterPayments();
    this.errorMessage = '';
  }

  printPayment(paymentId: number): void {
    const payment: Payment = this.payments.find(p => p.id === paymentId) as Payment;

    if (!payment) {
      this.errorMessage = 'Payment not found.';
      return;
    }

    const orders: Order[] = JSON.parse(localStorage.getItem('orders') || '[]');
    const order: Order | undefined = orders.find(o => o.id === payment.orderId);

    if (!order) {
      this.errorMessage = 'Order not found for this payment.';
      return;
    }

    const paidDate = payment.date ? new Date(payment.date) : new Date();

    const printContent = `
  <div class="payment-receipt" style="text-align: center;">
    <h1>Payment Receipt</h1>
    <p><strong>Payment ID:</strong> ${payment.id}</p>
    <p><strong>Order ID:</strong> ${payment.orderId}</p>
    <p><strong>Customer Name:</strong> ${order.customerName}</p>
    <p><strong>Amount:</strong> ₹${payment.amount}</p>
    <p><strong>Status:</strong> ${payment.status}</p>
    <p><strong>Paid On:</strong> ${paidDate.toLocaleDateString()}</p>
    <p><strong>Order Details:</strong></p>
    <h2>Order #${order.id} Details</h2>
    <p><strong>Customer:</strong> ${order.customerName}</p>
    <p><strong>Status:</strong> ${order.status}</p>
    <p><strong>Total Price:</strong> ₹${order.totalPrice}</p>
    <p *ngIf="order.address"><strong>Address:</strong> ${order.address}</p>
    <h3>Products:</h3>
    <ul>
      ${order.items.map(item => `<li>${item.productName} - Qty: ${item.quantity} - ₹${item.price}</li>`).join('')}
    </ul>
  </div>
`;


    const printWindow = window.open('', '', 'height=500,width=800');
    printWindow?.document.write(printContent);
    printWindow?.document.close();

    printWindow?.print();

    const printedBills = JSON.parse(localStorage.getItem('printedBills') || '[]');
    printedBills.push({ paymentId, date: new Date().toISOString() });
    localStorage.setItem('printedBills', JSON.stringify(printedBills));
  }
}
