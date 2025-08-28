import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { DEFAULT_PRODUCTS } from '../models/default-products';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

 private storageKey = 'products';

  constructor() {
    this.initializeDefaults();
  }

  private initializeDefaults() {
    const existing = localStorage.getItem(this.storageKey);
    if (!existing || JSON.parse(existing).length === 0) {
      localStorage.setItem(this.storageKey, JSON.stringify(DEFAULT_PRODUCTS));
    }
  }

  getAllProducts(): Product[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  addProduct(product: Product): void {
    const products = this.getAllProducts();
    product.id = Date.now();
    products.push(product);
    localStorage.setItem(this.storageKey, JSON.stringify(products));
  }
updateProduct(product: Product): void {
    const products = this.getAllProducts();
    const index = products.findIndex(p => p.id === product.id);
    if (index !== -1) {
      products[index] = product;
      localStorage.setItem(this.storageKey, JSON.stringify(products));
    }
  }
  deleteProduct(id: number): void {
    const products = this.getAllProducts().filter(p => p.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(products));
  }
  getById(id: number): Product | undefined {
    return this.getAllProducts().find(p => p.id === id);
  }
}
