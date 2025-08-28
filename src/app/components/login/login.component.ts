import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  userForm: FormGroup;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.userForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    const { email, password } = this.userForm.value;
    const user = this.authService.login(email, password);

    if (!user) {
      this.errorMessage = 'Invalid credentials. Please try again.';
      return;
    }

    switch (user?.role) {
      case 'ADMIN':
        this.router.navigate(['/admin/dashboard']);
        break;
      case 'CUSTOMER':
        this.router.navigate(['/customer/products']);
        break;
      case 'SUPPLIER':
        this.router.navigate(['/supplier/orders']);
        break;
      default:
        this.errorMessage = 'Invalid user role.';
        this.authService.logout();
        break;
    }
  }
}
