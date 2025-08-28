import { Component, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-supplier-layout',
  templateUrl: './supplier-layout.component.html',
  styleUrls: ['./supplier-layout.component.css']
})
export class SupplierLayoutComponent {
  @ViewChild('navMenu') navMenu!: ElementRef;
  isNavVisible = false;

  menus = [
    { key: 'profile', label: 'Profile', icon: 'person', link: '/supplier/profile' },
    { key: 'orders', label: 'Orders', icon: 'assignment', link: '/supplier/orders' },
    { key: 'logout', label: 'Logout', icon: 'logout', link: '' }
  ];

  constructor(private router: Router) {}

  toggleNav() {
    this.isNavVisible = !this.isNavVisible;
  }

  closeNav() {
    this.isNavVisible = false;
  }

  logout() {
    localStorage.removeItem('currentUser');

    this.router.navigate(['/login']);
  }
  
  navigateToDashboard(){
    this.router.navigate(['/supplier/orders']);
  }
}
