export interface  Order {
  id: number;
  customerId: number;
  customerName: string;
  items: OrderItem[];
  totalPrice: number;
  status: number;
  supplierId?: number;
  paymentStatus?: 'PAID' | 'UNPAID';
    address?: string;
}

interface OrderItem {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
}