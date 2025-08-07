import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-market',
  templateUrl: './market.component.html',
  styleUrls: ['./market.component.scss']
})
export class MarketComponent implements OnInit {
  // Market overview data
  marketOverview = {
    date: new Date().toLocaleDateString(),
    dowJones: { value: 34567.89, change: 123.45, changePercent: 0.36 },
    nasdaq: { value: 14234.56, change: -67.89, changePercent: -0.47 },
    sAndP500: { value: 4567.89, change: 23.45, changePercent: 0.52 },
    vix: { value: 18.34, change: -1.23, changePercent: -6.28 }
  };

  // Live stock prices (mock data)
  liveStocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 175.43, change: 2.34, changePercent: 1.35, volume: '45.2M' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.85, change: -1.23, changePercent: -0.32, volume: '23.1M' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.56, change: 3.45, changePercent: 2.48, volume: '18.7M' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 145.24, change: -0.87, changePercent: -0.60, volume: '32.4M' },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.50, change: 12.34, changePercent: 5.23, volume: '89.1M' },
    { symbol: 'META', name: 'Meta Platforms Inc.', price: 312.67, change: 5.43, changePercent: 1.77, volume: '15.3M' }
  ];

  // Top gainers and losers
  topGainers = [
    { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 456.78, change: 23.45, changePercent: 5.41 },
    { symbol: 'AMD', name: 'Advanced Micro Devices', price: 123.45, change: 8.76, changePercent: 7.64 },
    { symbol: 'CRM', name: 'Salesforce Inc.', price: 234.56, change: 12.34, changePercent: 5.55 }
  ];

  topLosers = [
    { symbol: 'NFLX', name: 'Netflix Inc.', price: 456.78, change: -23.45, changePercent: -4.89 },
    { symbol: 'PYPL', name: 'PayPal Holdings', price: 67.89, change: -3.21, changePercent: -4.52 },
    { symbol: 'UBER', name: 'Uber Technologies', price: 45.67, change: -2.34, changePercent: -4.87 }
  ];

  // Stock search
  searchControl = new FormControl('');
  filteredStocks: Observable<any[]> = new Observable();
  
  allStocks = [
    { symbol: 'AAPL', name: 'Apple Inc.' },
    { symbol: 'MSFT', name: 'Microsoft Corp.' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.' },
    { symbol: 'TSLA', name: 'Tesla Inc.' },
    { symbol: 'META', name: 'Meta Platforms Inc.' },
    { symbol: 'NVDA', name: 'NVIDIA Corp.' },
    { symbol: 'AMD', name: 'Advanced Micro Devices' },
    { symbol: 'CRM', name: 'Salesforce Inc.' },
    { symbol: 'NFLX', name: 'Netflix Inc.' },
    { symbol: 'PYPL', name: 'PayPal Holdings' },
    { symbol: 'UBER', name: 'Uber Technologies' },
    { symbol: 'JPM', name: 'JPMorgan Chase & Co.' },
    { symbol: 'JNJ', name: 'Johnson & Johnson' },
    { symbol: 'PG', name: 'Procter & Gamble Co.' },
    { symbol: 'V', name: 'Visa Inc.' },
    { symbol: 'WMT', name: 'Walmart Inc.' },
    { symbol: 'DIS', name: 'Walt Disney Co.' },
    { symbol: 'HD', name: 'Home Depot Inc.' },
    { symbol: 'BAC', name: 'Bank of America Corp.' }
  ];

  // Market sectors performance
  sectorPerformance = [
    { sector: 'Technology', change: 2.34, changePercent: 1.25, color: '#2196F3' },
    { sector: 'Healthcare', change: -0.87, changePercent: -0.45, color: '#4CAF50' },
    { sector: 'Financials', change: 1.23, changePercent: 0.67, color: '#FF9800' },
    { sector: 'Consumer Discretionary', change: 0.56, changePercent: 0.23, color: '#9C27B0' },
    { sector: 'Energy', change: -1.45, changePercent: -0.89, color: '#F44336' },
    { sector: 'Industrials', change: 0.78, changePercent: 0.34, color: '#607D8B' }
  ];

  // Market news
  marketNews = [
    {
      title: 'Federal Reserve Signals Potential Rate Cut',
      summary: 'The Federal Reserve indicated a possible interest rate reduction in the coming months, boosting market sentiment.',
      time: '2 hours ago',
      impact: 'positive'
    },
    {
      title: 'Tech Earnings Beat Expectations',
      summary: 'Major technology companies reported stronger-than-expected quarterly earnings, driving market gains.',
      time: '4 hours ago',
      impact: 'positive'
    },
    {
      title: 'Oil Prices Decline on Supply Concerns',
      summary: 'Crude oil prices fell as concerns about oversupply and weakening demand weighed on the market.',
      time: '6 hours ago',
      impact: 'negative'
    }
  ];

  selectedStock: any = null;
  showStockDetails = false;

  ngOnInit() {
    this.filteredStocks = this.searchControl.valueChanges.pipe(
      startWith(''),
      map(value => this._filterStocks(value || ''))
    );
  }

  private _filterStocks(value: string): any[] {
    const filterValue = value.toLowerCase();
    return this.allStocks.filter(stock => 
      stock.symbol.toLowerCase().includes(filterValue) ||
      stock.name.toLowerCase().includes(filterValue)
    );
  }

  selectStock(stock: any) {
    this.selectedStock = stock;
    this.showStockDetails = true;
    this.searchControl.setValue('');
  }

  closeStockDetails() {
    this.showStockDetails = false;
    this.selectedStock = null;
  }

  getChangeColor(change: number): string {
    return change >= 0 ? 'positive' : 'negative';
  }

  getChangeIcon(change: number): string {
    return change >= 0 ? 'trending_up' : 'trending_down';
  }

  formatNumber(num: number): string {
    return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  getNewsImpactClass(impact: string): string {
    return `news-${impact}`;
  }

  getAbsValue(value: number): number {
    return Math.abs(value);
  }
} 