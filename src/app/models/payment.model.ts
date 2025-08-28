export interface Payment {
  id: number;
  orderId: number;
  customerId: number;
  amount: number;
  status: 'PENDING' | 'PAID';
  date?: string; 
}
