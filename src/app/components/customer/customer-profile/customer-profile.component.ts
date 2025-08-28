import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/models/user.model';

@Component({
  selector: 'app-customer-profile',
  templateUrl: './customer-profile.component.html',
  styleUrls: ['./customer-profile.component.css']
})
export class CustomerProfileComponent implements OnInit {
  user: Partial<User> = {};
  originalUser: Partial<User> = {};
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
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!currentUser || !currentUser.id) {
      this.errorMessage = 'User not logged in.';
      return;
    }
    this.user = { ...currentUser };
    this.originalUser = { ...currentUser };
  }

  enableEditing(): void {
    this.isEditing = true;
    this.successMessage = '';
    this.errorMessage = '';
  }

  cancelEditing(): void {
    this.user = { ...this.originalUser };
    this.isEditing = false;
    this.successMessage = '';
    this.errorMessage = '';
  }

  updateProfile(): void {
    if (!this.user.name || !this.user.email || !this.user.phone) {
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

    let users: User[] = JSON.parse(storedUsers);

    const userIndex = users.findIndex(u => u.id.toString() === this.user.id?.toString());
    if (userIndex === -1) {
      this.errorMessage = 'User not found in users list.';
      this.successMessage = '';
      return;
    }

    users[userIndex] = {
      ...users[userIndex],
      name: this.user.name!,
      email: this.user.email!,
      phone: this.user.phone!
    };

    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(users[userIndex]));

    this.originalUser = { ...users[userIndex] };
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

    if (this.passwordData.currentPassword !== this.user.password) {
      this.passwordErrorMessage = 'Current password is incorrect.';
      return;
    }

    const storedUsers = localStorage.getItem('users');
    if (!storedUsers) {
      this.passwordErrorMessage = 'No users found in storage.';
      return;
    }

    let users: User[] = JSON.parse(storedUsers);
    const userIndex = users.findIndex(u => u.id.toString() === this.user.id?.toString());
    if (userIndex === -1) {
      this.passwordErrorMessage = 'User not found.';
      return;
    }

    users[userIndex].password = this.passwordData.newPassword;
    localStorage.setItem('users', JSON.stringify(users));

    this.user.password = this.passwordData.newPassword;
    localStorage.setItem('currentUser', JSON.stringify(this.user));

    this.passwordSuccessMessage = 'Password changed successfully.';
    this.passwordData = { currentPassword: '', newPassword: '', confirmPassword: '' };

    setTimeout(() => {
      this.passwordSuccessMessage = '';
    }, 2000);
  }
}
