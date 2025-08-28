import { Product } from "./product.model";

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Smartphone',
    price: 19999,
    qty: 50,
    description: 'Latest Android smartphone with 5G support and long-lasting battery.',
    image:'phone.jpg'
  },
  {
    id: 2,
    name: 'Laptop',
    price: 59999,
    qty: 20,
    description: 'High-performance laptop for professionals with fast SSD and great display.',
    image: 'laptop.jpg'
  },
  {
    id: 3,
    name: 'Running Shoes',
    price: 2999,
    qty: 100,
    description: 'Comfortable and stylish running shoes designed for athletes.',
    image: 'shoes.jpg'
  }
];
