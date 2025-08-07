import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
  children?: MenuItem[];
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  menuItems: MenuItem[] = [
    {
      label: 'Home',
      icon: 'home',
      route: '/home'
    },
    {
      label: 'Market',
      icon: 'show_chart',
      route: '/market'
    },
    {
      label: 'Trading',
      icon: 'swap_horiz',
      route: '/trading'
    },
    {
      label: 'Portfolio',
      icon: 'account_balance_wallet',
      route: '/portfolio'
    },
    {
      label: 'Education',
      icon: 'school',
      route: '/education'
    },
    {
      label: 'Support',
      icon: 'help',
      route: '/support'
    },
    {
      label: 'Funding',
      icon: 'account_balance',
      route: '/funding'
    }
  ];

  constructor(private router: Router) {}

  navigateTo(route: string) {
    this.router.navigate([route]);
  }
} 