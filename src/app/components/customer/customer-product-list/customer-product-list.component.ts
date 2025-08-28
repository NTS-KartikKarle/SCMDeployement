import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Payment } from 'src/app/models/payment.model';
import { Product } from 'src/app/models/product.model';
import { OrderStatusPipe } from 'src/app/pipes/order-status.pipe';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-customer-product-list',
  templateUrl: './customer-product-list.component.html',
  styleUrls: ['./customer-product-list.component.css']
})
export class CustomerProductListComponent implements OnInit {

  products: Product[] = [];
  cart: { [productId: number]: { quantity: number } } = {};

  showAddressModal = false;
  orderAddress = '';

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.products = this.productService.getAllProducts();
  }

  increaseQty(product: Product) {
    if (product.qty <= 0) return;

    product.qty--;
    this.productService.updateProduct(product);

    if (!this.cart[product.id!]) {
      this.cart[product.id!] = { quantity: 1 };
    } else {
      this.cart[product.id!].quantity++;
    }
  }

  decreaseQty(product: Product) {
    const cartItem = this.cart[product.id!];
    if (!cartItem || cartItem.quantity === 0) return;

    product.qty++;
    this.productService.updateProduct(product);

    cartItem.quantity--;
    if (cartItem.quantity === 0) {
      delete this.cart[product.id!];
    }
  }

  hasCartItems(): boolean {
    return Object.keys(this.cart).length > 0;
  }

  placeOrder() {
    this.orderAddress = '';
    this.showAddressModal = true;
  }

  confirmPlaceOrder() {
    if (!this.orderAddress.trim()) {
      alert('Please enter a delivery address.');
      return;
    }

    const orders: any[] = JSON.parse(localStorage.getItem('orders') || '[]');

    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const customerId = currentUser.id;
    const customerName = currentUser.name || 'Customer';

    const orderItems = Object.keys(this.cart).map(id => {
      const product = this.products.find(p => p.id === Number(id))!;
      return {
        productId: product.id!,
        productName: product.name,
        quantity: this.cart[product.id!].quantity,
        price: product.price
      };
    });

    const totalPrice = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const newOrder = {
      id: Date.now(),
      customerId,
      customerName,
      items: orderItems,
      totalPrice,
      status: 1,
      paymentStatus: 'UNPAID',
      address: this.orderAddress.trim()
    };

    orders.push(newOrder);

    localStorage.setItem('orders', JSON.stringify(orders));

    const payments: Payment[] = JSON.parse(localStorage.getItem('payments') || '[]');
    const newPayment: Payment = {
      id: Date.now(),
      orderId: newOrder.id,
      customerId: newOrder.customerId,
      amount: newOrder.totalPrice,
      status: 'PENDING',
    };
    payments.push(newPayment);
    localStorage.setItem('payments', JSON.stringify(payments));

    this.cart = {};
    this.showAddressModal = false;
    this.router.navigate(['/customer/orders']);
  }

  cancelPlaceOrder() {
    this.showAddressModal = false;
  }

  setDefaultImage(event: any) {
    event.target.src = 'assets/dummy.jpg';
  }
}
