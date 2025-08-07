import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss']
})
export class PortfolioComponent implements OnInit {
  // Portfolio overview data
  portfolioOverview = {
    totalValue: 125750.00,
    totalCost: 120000.00,
    totalGain: 5750.00,
    totalGainPercent: 4.79,
    cashBalance: 15250.00,
    buyingPower: 45250.00,
    dayChange: 1234.56,
    dayChangePercent: 0.99
  };

  // Portfolio holdings
  holdings = [
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      shares: 50,
      avgPrice: 150.00,
      currentPrice: 175.43,
      marketValue: 8771.50,
      totalCost: 7500.00,
      gain: 1271.50,
      gainPercent: 16.95,
      dayChange: 117.15,
      dayChangePercent: 1.35
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corp.',
      shares: 25,
      avgPrice: 320.00,
      currentPrice: 378.85,
      marketValue: 9471.25,
      totalCost: 8000.00,
      gain: 1471.25,
      gainPercent: 18.39,
      dayChange: -30.75,
      dayChangePercent: -0.32
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      shares: 30,
      avgPrice: 135.00,
      currentPrice: 142.56,
      marketValue: 4276.80,
      totalCost: 4050.00,
      gain: 226.80,
      gainPercent: 5.60,
      dayChange: 103.50,
      dayChangePercent: 2.48
    },
    {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      shares: 20,
      avgPrice: 220.00,
      currentPrice: 248.50,
      marketValue: 4970.00,
      totalCost: 4400.00,
      gain: 570.00,
      gainPercent: 12.95,
      dayChange: 246.80,
      dayChangePercent: 5.23
    },
    {
      symbol: 'NVDA',
      name: 'NVIDIA Corp.',
      shares: 15,
      avgPrice: 400.00,
      currentPrice: 456.78,
      marketValue: 6851.70,
      totalCost: 6000.00,
      gain: 851.70,
      gainPercent: 14.20,
      dayChange: 351.75,
      dayChangePercent: 5.41
    }
  ];

  // Recent trades
  recentTrades = [
    {
      date: '2024-01-15',
      time: '14:30',
      symbol: 'AAPL',
      action: 'BUY',
      shares: 10,
      price: 175.43,
      total: 1754.30,
      status: 'Filled'
    },
    {
      date: '2024-01-14',
      time: '11:15',
      symbol: 'MSFT',
      action: 'SELL',
      shares: 5,
      price: 378.85,
      total: 1894.25,
      status: 'Filled'
    },
    {
      date: '2024-01-13',
      time: '09:45',
      symbol: 'GOOGL',
      action: 'BUY',
      shares: 15,
      price: 142.56,
      total: 2138.40,
      status: 'Filled'
    },
    {
      date: '2024-01-12',
      time: '16:20',
      symbol: 'TSLA',
      action: 'BUY',
      shares: 8,
      price: 248.50,
      total: 1988.00,
      status: 'Filled'
    },
    {
      date: '2024-01-11',
      time: '13:10',
      symbol: 'NVDA',
      action: 'SELL',
      shares: 3,
      price: 456.78,
      total: 1370.34,
      status: 'Filled'
    }
  ];

  // Portfolio performance data
  performanceData = {
    daily: [
      { date: '2024-01-10', value: 123500.00 },
      { date: '2024-01-11', value: 124200.00 },
      { date: '2024-01-12', value: 123800.00 },
      { date: '2024-01-13', value: 124500.00 },
      { date: '2024-01-14', value: 124800.00 },
      { date: '2024-01-15', value: 125750.00 }
    ],
    monthly: [
      { month: 'Aug 2023', value: 115000.00 },
      { month: 'Sep 2023', value: 117500.00 },
      { month: 'Oct 2023', value: 116800.00 },
      { month: 'Nov 2023', value: 118200.00 },
      { month: 'Dec 2023', value: 120500.00 },
      { month: 'Jan 2024', value: 125750.00 }
    ]
  };

  // Portfolio allocation by sector
  sectorAllocation = [
    { sector: 'Technology', percentage: 45.2, value: 56840.00 },
    { sector: 'Healthcare', percentage: 18.5, value: 23263.75 },
    { sector: 'Consumer Discretionary', percentage: 15.8, value: 19868.50 },
    { sector: 'Financials', percentage: 12.3, value: 15467.25 },
    { sector: 'Energy', percentage: 8.2, value: 10310.50 }
  ];

  // Risk metrics
  riskMetrics = {
    beta: 1.15,
    alpha: 2.34,
    sharpeRatio: 1.45,
    maxDrawdown: -8.5,
    volatility: 12.3
  };

  selectedTimeframe = '1M';
  showTradeDetails = false;
  selectedTrade: any = null;

  ngOnInit() {
    // Initialize portfolio data
  }

  getChangeColor(change: number): string {
    return change >= 0 ? 'positive' : 'negative';
  }

  getChangeIcon(change: number): string {
    return change >= 0 ? 'trending_up' : 'trending_down';
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  }

  formatNumber(num: number): string {
    return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  getActionColor(action: string): string {
    return action === 'BUY' ? 'success' : 'warn';
  }

  getStatusColor(status: string): string {
    return status === 'Filled' ? 'success' : 'warn';
  }

  selectTrade(trade: any) {
    this.selectedTrade = trade;
    this.showTradeDetails = true;
  }

  closeTradeDetails() {
    this.showTradeDetails = false;
    this.selectedTrade = null;
  }

  getTotalShares(): number {
    return this.holdings.reduce((total, holding) => total + holding.shares, 0);
  }

  getTopGainers(): any[] {
    return this.holdings
      .filter(holding => holding.gain > 0)
      .sort((a, b) => b.gainPercent - a.gainPercent)
      .slice(0, 3);
  }

  getTopLosers(): any[] {
    return this.holdings
      .filter(holding => holding.gain < 0)
      .sort((a, b) => a.gainPercent - b.gainPercent)
      .slice(0, 3);
  }

  getSectorColor(sector: string): string {
    const colors = {
      'Technology': '#2196F3',
      'Healthcare': '#4CAF50',
      'Consumer Discretionary': '#9C27B0',
      'Financials': '#FF9800',
      'Energy': '#F44336'
    };
    return colors[sector as keyof typeof colors] || '#607D8B';
  }
} 