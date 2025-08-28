export interface SignupRequest {
  id: number;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'CUSTOMER' | 'SUPPLIER';
}
