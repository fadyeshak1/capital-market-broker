import { Component } from '@angular/core';

@Component({
  selector: 'app-trading',
  templateUrl: './trading.component.html',
  styleUrls: ['./trading.component.scss']
})
export class TradingComponent {
  // Trading hours data
  tradingHours = {
    marketOpen: '09:30 AM',
    marketClose: '04:00 PM',
    preMarket: '04:00 AM - 09:30 AM',
    afterHours: '04:00 PM - 08:00 PM',
    timezone: 'Eastern Time (ET)'
  };

  // Commission and fees
  commissionRates = {
    stockTrades: '$0.00 per trade',
    optionsTrades: '$0.65 per contract',
    mutualFunds: '$0.00',
    etfs: '$0.00',
    bonds: '$1.00 per bond',
    minimumDeposit: '$0.00'
  };

  // Order types explanation
  orderTypes = [
    {
      type: 'Market Order',
      description: 'Buy or sell immediately at the current market price',
      pros: ['Executes immediately', 'Guaranteed execution'],
      cons: ['Price may vary', 'No price protection'],
      bestFor: 'Quick trades when price is less important than speed'
    },
    {
      type: 'Limit Order',
      description: 'Buy or sell at a specific price or better',
      pros: ['Price protection', 'Control over execution price'],
      cons: ['May not execute', 'No guarantee of execution'],
      bestFor: 'When you want to control the price you pay or receive'
    },
    {
      type: 'Stop Order',
      description: 'Becomes a market order when a specific price is reached',
      pros: ['Limits losses', 'Protects profits'],
      cons: ['May execute at worse price', 'No price guarantee'],
      bestFor: 'Risk management and protecting profits'
    },
    {
      type: 'Stop-Limit Order',
      description: 'Combines stop and limit orders for price protection',
      pros: ['Price protection', 'Risk management'],
      cons: ['May not execute', 'More complex'],
      bestFor: 'Advanced traders who want price protection with stop orders'
    }
  ];

  // Trading process steps
  tradingSteps = [
    {
      step: 1,
      title: 'Research & Analysis',
      description: 'Analyze the stock using fundamental and technical analysis',
      icon: 'analytics'
    },
    {
      step: 2,
      title: 'Set Your Strategy',
      description: 'Decide on entry/exit points and position size',
      icon: 'strategy'
    },
    {
      step: 3,
      title: 'Place Your Order',
      description: 'Choose order type and enter your trade',
      icon: 'order_placement'
    },
    {
      step: 4,
      title: 'Monitor & Manage',
      description: 'Track your position and adjust as needed',
      icon: 'monitoring'
    }
  ];

  // Risk management tips
  riskManagementTips = [
    'Never invest more than you can afford to lose',
    'Diversify your portfolio across different sectors',
    'Set stop-loss orders to limit potential losses',
    'Don\'t let emotions drive your trading decisions',
    'Keep a trading journal to learn from your trades',
    'Consider using position sizing to manage risk'
  ];

  // Sample chatbot dialogs
  chatbotDialogs = [
    {
      user: 'How do I place a buy order?',
      bot: 'To place a buy order, go to the trading platform, search for the stock symbol, select "Buy", choose your order type (Market or Limit), enter the quantity, and click "Place Order".'
    },
    {
      user: 'What\'s the difference between market and limit orders?',
      bot: 'Market orders execute immediately at the current market price, while limit orders only execute at your specified price or better. Market orders guarantee execution but not price, while limit orders guarantee price but not execution.'
    },
    {
      user: 'What are the trading hours?',
      bot: 'Regular market hours are 9:30 AM to 4:00 PM Eastern Time, Monday through Friday. We also offer pre-market trading from 4:00 AM to 9:30 AM and after-hours trading from 4:00 PM to 8:00 PM ET.'
    },
    {
      user: 'How much are the trading fees?',
      bot: 'We offer $0 commission on stock and ETF trades. Options trades cost $0.65 per contract, and bond trades are $1.00 per bond. There are no account minimums or maintenance fees.'
    }
  ];

  selectedOrderType: string | null = null;
  showRiskManagement = false;

  selectOrderType(type: string) {
    this.selectedOrderType = this.selectedOrderType === type ? null : type;
  }

  toggleRiskManagement() {
    this.showRiskManagement = !this.showRiskManagement;
  }
} 