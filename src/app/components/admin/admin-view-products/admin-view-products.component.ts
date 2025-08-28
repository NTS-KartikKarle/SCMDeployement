import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from 'src/app/models/product.model';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-admin-view-products',
  templateUrl: './admin-view-products.component.html',
  styleUrls: ['./admin-view-products.component.css']
})
export class AdminViewProductsComponent implements OnInit {
  products: Product[] = [];

  constructor(private ps: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.products = this.ps.getAllProducts();
  }

  delete(id: number) {
    this.ps.deleteProduct(id);
    this.products = this.ps.getAllProducts();
  }

 edit(id: number) {
  this.router.navigate(['/admin/products/update', id]);
}
onImageError(event: Event) {
  const target = event.target as HTMLImageElement;
  target.src = 'assets/dummy.jpg'; 
}

}