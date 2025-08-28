import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-admin-add-product',
  templateUrl: './admin-add-product.component.html',
  styleUrls: ['./admin-add-product.component.css']
})
export class AdminAddProductComponent {

productForm: FormGroup;
  successMessage = '';
  photoFile: File | null = null;
  photoPreview: string | ArrayBuffer | null = null;

  dummyPhotoUrl = 'assets/dummy.jpg';

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
        private router: Router,
  ) {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      price: [0, [Validators.required, Validators.min(0.01)]],
      quantity: [0, [Validators.required, Validators.min(1)]],
      photo: ['']
    });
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
    const formValue = this.productForm.value;

    if (this.photoFile) {
      const reader = new FileReader();
      reader.onload = () => {
        const productData = {
          id: Date.now(),
          name: formValue.name,
          price: formValue.price,
          qty: formValue.quantity,
          description: formValue.description,
          image: reader.result as string,  
        };
        this.productService.addProduct(productData);
        this.afterAddProduct();
      };
      reader.readAsDataURL(this.photoFile);
    } else {
      const productData = {
        id: Date.now(),
        name: formValue.name,
        price: formValue.price,
        qty: formValue.quantity,
        description: formValue.description,
        image: this.dummyPhotoUrl 
      };
      this.productService.addProduct(productData);
      this.afterAddProduct();
    }
  }
}


  afterAddProduct() {
    this.successMessage = 'Product added successfully!';
    this.productForm.reset();
    this.photoFile = null;
    this.photoPreview = null;
setTimeout(() => this.router.navigate(['/admin/products']), 2000);

   
    this.productForm.patchValue({
      price: 0,
      quantity: 0
    });
  }
}
