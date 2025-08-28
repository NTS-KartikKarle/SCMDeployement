import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from 'src/app/services/product.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Product } from 'src/app/models/product.model';

@Component({
  selector: 'app-admin-update-product',
  templateUrl: './admin-update-product.component.html',
  styleUrls: ['./admin-update-product.component.css']
})
export class AdminUpdateProductComponent implements OnInit {
  productForm: FormGroup;
  successMessage = '';
  photoFile: File | null = null;
  photoPreview: string | ArrayBuffer | null = null;

  productId: number = 0;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {
    this.productForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      description: [''],
      price: [0, [Validators.required, Validators.min(0.01)]],
      quantity: [0, [Validators.required, Validators.min(1)]],
      photo: ['']
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.productId = +idParam;
      const product = this.productService.getById(this.productId);

      if (product) {
        this.productForm.patchValue({
          id: product.id,
          name: product.name,
          description: product.description,
          price: product.price,
          quantity: product.qty,
          photo: product.image
        });

        this.photoPreview = product.image;
      }
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files[0]) {
      this.photoFile = input.files[0];

      const reader = new FileReader();
      reader.onload = e => this.photoPreview = reader.result;
      reader.readAsDataURL(this.photoFile);
    }
  }

  onSubmit() {
    if (this.productForm.valid) {
      const updatedProduct: Product = {
        id: this.productId,
        name: this.productForm.value.name,
        description: this.productForm.value.description,
        price: this.productForm.value.price,
        qty: this.productForm.value.quantity,
        image: ''
      };

      if (this.photoFile) {
        const reader = new FileReader();
        reader.onload = () => {
          updatedProduct.image = reader.result as string;
          this.saveProduct(updatedProduct);
        };
        reader.readAsDataURL(this.photoFile);
      } else {
        updatedProduct.image = this.productForm.value.photo;
        this.saveProduct(updatedProduct);
      }
    }
}
saveProduct(product: Product) {
    this.productService.updateProduct(product);
    this.successMessage = 'Product updated successfully!';
    setTimeout(() => this.router.navigate(['/admin/products']), 1000);
  }
  cancel() {
  this.router.navigate(['/admin/products']);
}
}