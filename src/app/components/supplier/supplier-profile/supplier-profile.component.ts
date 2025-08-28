import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-supplier-profile',
  templateUrl: './supplier-profile.component.html',
  styleUrls: ['./supplier-profile.component.css']
})
export class SupplierProfileComponent implements OnInit {
  supplier: any = {};
  originalSupplier: any = {};
  isEditing = false;
  successMessage = '';
  errorMessage = '';

  passwordData = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };
  passwordSuccessMessage = '';
  passwordErrorMessage = '';
  passwordMismatch = false;

  ngOnInit(): void {
    const currentSupplier = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!currentSupplier || !currentSupplier.id) {
      this.errorMessage = 'Supplier not logged in.';
      return;
    }
    this.supplier = { ...currentSupplier };
    this.originalSupplier = { ...currentSupplier };
  }

  enableEditing(): void {
    this.isEditing = true;
    this.successMessage = '';
    this.errorMessage = '';
  }

  cancelEditing(): void {
    this.supplier = { ...this.originalSupplier };
    this.isEditing = false;
    this.successMessage = '';
    this.errorMessage = '';
  }

  updateProfile(): void {
    if (!this.supplier.name || !this.supplier.email || !this.supplier.phone) {
      this.errorMessage = 'Please fill in all required fields.';
      this.successMessage = '';
      return;
    }

    const storedUsers = localStorage.getItem('users');
    if (!storedUsers) {
      this.errorMessage = 'No users found in storage.';
      this.successMessage = '';
      return;
    }

    let users = JSON.parse(storedUsers);

    const index = users.findIndex((u: any) => u.id.toString() === this.supplier.id?.toString());
    if (index === -1) {
      this.errorMessage = 'Supplier not found.';
      this.successMessage = '';
      return;
    }

    users[index] = {
      ...users[index],
      name: this.supplier.name,
      email: this.supplier.email,
      phone: this.supplier.phone
    };

    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(users[index]));

    this.originalSupplier = { ...users[index] };
    this.isEditing = false;
    this.successMessage = 'Profile updated successfully.';
    this.errorMessage = '';

    setTimeout(() => {
      this.successMessage = '';
    }, 2000);
  }
  changePassword(): void {
  this.passwordSuccessMessage = '';
  this.passwordErrorMessage = '';
  this.passwordMismatch = false;

  if (this.passwordData.newPassword !== this.passwordData.confirmPassword) {
    this.passwordMismatch = true;
    return;
  }

  if (this.passwordData.currentPassword !== this.supplier.password) {
    this.passwordErrorMessage = 'Current password is incorrect.';
    return;
  }

  const storedUsers = localStorage.getItem('users');
  if (!storedUsers) {
    this.passwordErrorMessage = 'No users found in storage.';
    return;
  }

  let users: any[] = JSON.parse(storedUsers);
  const userIndex = users.findIndex(u => u.id.toString() === this.supplier.id?.toString());
  if (userIndex === -1) {
    this.passwordErrorMessage = 'Supplier not found.';
    return;
  }

  users[userIndex].password = this.passwordData.newPassword;
  localStorage.setItem('users', JSON.stringify(users));

  this.supplier.password = this.passwordData.newPassword;
  localStorage.setItem('currentUser', JSON.stringify(this.supplier));

  this.passwordSuccessMessage = 'Password changed successfully.';
  this.passwordData = { currentPassword: '', newPassword: '', confirmPassword: '' };

  setTimeout(() => {
    this.passwordSuccessMessage = '';
  }, 2000);
}

}
