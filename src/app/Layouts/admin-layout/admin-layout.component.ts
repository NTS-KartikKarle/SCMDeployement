import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-admin-layout',
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.css']
})


export class AdminLayoutComponent {
  constructor(private router: Router, private authService: AuthService) {}
  
  menus = [
  {
    key: 'product',
    label: 'Products',
    icon: 'inventory', 
    items: [
      { label: 'Add Product', link: '/admin/products/add' },
      { label: 'Fetch All Products', link: '/admin/products' }
    ]
  },
  {
    key: 'customer',
    label: 'Customers',
    icon: 'people',  
    link: '/admin/customers',
    items: []
  },
  {
    key: 'supplier',
    label: 'Suppliers',
    icon: 'local_shipping', 
    link: '/admin/suppliers',
    items: []
  },
  {
    key: 'order',
    label: 'Orders',
    icon: 'assignment', 
    link: '/admin/orders',
    items: []
  },
  {
    key: 'payment',
    label: 'Payments',
    icon: 'payment', 
    link: '/admin/payments', 
    items: []
  },
  {
    key: 'requests',
    label: 'Signup Requests',
    icon: 'person_add',
    link: '/admin/requests', 
    items: []
  },
    {
    key: 'logout',
    label: 'Logout',
    icon: 'logout',
    items: []
  }
];

isNavVisible = false;
  activeMenu: string | null = null;

  @ViewChild('navMenu') navMenuRef!: ElementRef;
  isMobile = window.innerWidth <= 768;


  toggleNav() {
    this.isNavVisible = !this.isNavVisible;
  }

  toggleDropdown(menuKey: string) {
    this.activeMenu = this.activeMenu === menuKey ? null : menuKey;
  }

  closeNav() {
    this.isNavVisible = false;
    this.activeMenu = null;
  }

  @HostListener('document:click', ['$event'])
  handleClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    const clickedInside = this.navMenuRef?.nativeElement.contains(target);
    const clickedToggle = target.closest('.nav-toggle');

    if (!clickedInside && !clickedToggle) {
      this.closeNav();
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  navigateToDashboard(){
    this.router.navigate(['/admin/dashboard']);
  }
}
