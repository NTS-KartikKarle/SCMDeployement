import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  signupForm: FormGroup;
  successMessage = '';
  errorMessage = '';

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      password: ['', Validators.required],
      role: ['', Validators.required]
    });
  }
onSubmit() {
  if (this.signupForm.invalid) return;

  const data = this.signupForm.value;

  if (data.role === 'ADMIN') {
    this.errorMessage = 'Admin signup is not allowed';
    this.successMessage = '';
    return;
  }

  const success = this.authService.submitSignupRequest(data);

  if (!success) {
    this.errorMessage = 'Email already exists in system. Please use a different one.';
    this.successMessage = '';
    return;
  }

  this.successMessage = 'Signup request submitted. Please wait for admin approval.';
  this.errorMessage = '';
  this.signupForm.reset();
   setTimeout(() => {
    this.successMessage = '';
  }, 4000);
}

}
