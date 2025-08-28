import { Component, ElementRef, HostListener, OnInit, ViewChild } from "@angular/core";
import { Router } from "@angular/router";
import { AuthService } from "src/app/services/auth.service";

@Component({
  selector: 'app-customer-layout',
  templateUrl: './customer-layout.component.html',
  styleUrls: ['./customer-layout.component.css']
})
export class CustomerLayoutComponent implements OnInit {
  isMobile = window.innerWidth <= 768;
  isNavVisible = false;
  activeMenu: string | null = null;

  @ViewChild('navMenu') navMenuRef!: ElementRef;

  menus = [
    
    { key: 'profile', label: 'Profile', icon: 'person', link: '/customer/profile', items: [] },
    { key: 'products', label: 'Products', icon: 'inventory_2', link: '/customer/products', items: [] },
    { key: 'orders', label: 'My Orders', icon: 'shopping_cart', link: '/customer/orders', items: [] }
,
    { key: 'payments', label: 'Payments', icon: 'payment', link: '/customer/payments', items: [] },
    { key: 'logout', label: 'Logout', icon: 'logout', link: '', items: [] }
  ];

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.checkScreen();
  }

  @HostListener('window:resize')
  checkScreen() {
    this.isMobile = window.innerWidth <= 768;
    if (!this.isMobile) {
      this.isNavVisible = false;
      this.activeMenu = null;
    }
  }

  toggleNav() {
    this.isNavVisible = !this.isNavVisible;
  }

  toggleDropdown(key: string) {
    this.activeMenu = this.activeMenu === key ? null : key;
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
     this.router.navigate(['/customer/products']);
  }
}
