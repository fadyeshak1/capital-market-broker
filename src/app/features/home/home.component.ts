import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface FeatureCard {
  title: string;
  description: string;
  icon: string;
  route: string;
  color: string;
}

interface MarketData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  features: FeatureCard[] = [
    {
      title: 'Market Data',
      description: 'Real-time stock prices, charts, and market analysis',
      icon: 'show_chart',
      route: '/market',
      color: 'primary'
    },
    {
      title: 'Trading Platform',
      description: 'Advanced trading tools and order management',
      icon: 'swap_horiz',
      route: '/trading',
      color: 'accent'
    },
    {
      title: 'Portfolio Management',
      description: 'Track your investments and performance',
      icon: 'account_balance_wallet',
      route: '/portfolio',
      color: 'primary'
    },
    {
      title: 'Education Center',
      description: 'Learn trading strategies and market basics',
      icon: 'school',
      route: '/education',
      color: 'accent'
    }
  ];

  marketData: MarketData[] = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 2.15, changePercent: 1.45 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 2750.80, change: -15.20, changePercent: -0.55 },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 310.45, change: 5.30, changePercent: 1.74 },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 850.20, change: 25.80, changePercent: 3.13 }
  ];

  constructor(private router: Router) {}

  navigateTo(route: string) {
    this.router.navigate([route]);
  }

  getChangeColor(change: number): string {
    return change >= 0 ? 'positive' : 'negative';
  }
} 