import { Component } from '@angular/core';

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss']
})
export class EducationComponent {
  // Market basics topics
  marketBasics = [
    {
      title: 'What is a Stock?',
      description: 'Learn the fundamentals of stock ownership and how companies raise capital.',
      icon: 'trending_up',
      content: 'A stock represents ownership in a company. When you buy a stock, you\'re purchasing a small piece of that company, called a share. As a shareholder, you have the right to vote on certain company decisions and may receive dividends if the company distributes profits.',
      difficulty: 'Beginner',
      duration: '5 min read'
    },
    {
      title: 'Understanding the Capital Market',
      description: 'Explore how capital markets function and their role in the economy.',
      icon: 'account_balance',
      content: 'Capital markets are where buyers and sellers come together to trade financial securities like stocks and bonds. They provide companies with access to capital for growth and investors with opportunities to earn returns on their investments.',
      difficulty: 'Beginner',
      duration: '8 min read'
    },
    {
      title: 'Trading vs Investing',
      description: 'Understand the key differences between trading and long-term investing.',
      icon: 'compare_arrows',
      content: 'Trading involves buying and selling securities frequently to profit from short-term price movements. Investing focuses on buying and holding securities for the long term, typically years or decades, to benefit from company growth and compound returns.',
      difficulty: 'Beginner',
      duration: '6 min read'
    },
    {
      title: 'Understanding Market Risks',
      description: 'Learn about the various risks involved in stock market investing.',
      icon: 'warning',
      content: 'Market risks include volatility, economic downturns, company-specific risks, and liquidity risks. Understanding these risks helps you make informed investment decisions and develop appropriate risk management strategies.',
      difficulty: 'Intermediate',
      duration: '10 min read'
    }
  ];

  // Trading education topics
  tradingEducation = [
    {
      title: 'Order Types Explained',
      description: 'Master different order types and when to use them.',
      icon: 'list_alt',
      content: 'Market orders execute immediately at current prices, while limit orders only execute at specified prices. Stop orders become market orders when prices reach certain levels, and stop-limit orders combine both features.',
      difficulty: 'Intermediate',
      duration: '12 min read'
    },
    {
      title: 'Technical Analysis Basics',
      description: 'Learn to read charts and identify trading patterns.',
      icon: 'analytics',
      content: 'Technical analysis uses price charts and indicators to identify trends and predict future price movements. Common tools include moving averages, support/resistance levels, and volume analysis.',
      difficulty: 'Intermediate',
      duration: '15 min read'
    },
    {
      title: 'Fundamental Analysis',
      description: 'Analyze company financials and business fundamentals.',
      icon: 'assessment',
      content: 'Fundamental analysis evaluates a company\'s financial health, business model, competitive position, and growth prospects. Key metrics include P/E ratios, revenue growth, profit margins, and debt levels.',
      difficulty: 'Advanced',
      duration: '20 min read'
    },
    {
      title: 'Portfolio Diversification',
      description: 'Learn how to build a well-diversified investment portfolio.',
      icon: 'pie_chart',
      content: 'Diversification spreads risk across different assets, sectors, and geographies. A well-diversified portfolio can reduce volatility and improve risk-adjusted returns over time.',
      difficulty: 'Intermediate',
      duration: '10 min read'
    }
  ];

  // Risk management topics
  riskManagement = [
    {
      title: 'Setting Stop Losses',
      description: 'Protect your capital with proper stop-loss strategies.',
      icon: 'security',
      content: 'Stop losses automatically sell positions when prices fall below predetermined levels, limiting potential losses. They\'re essential for risk management and protecting your investment capital.',
      difficulty: 'Intermediate',
      duration: '8 min read'
    },
    {
      title: 'Position Sizing',
      description: 'Determine the right amount to invest in each position.',
      icon: 'scatter_plot',
      content: 'Position sizing determines how much capital to allocate to each investment. Proper position sizing helps manage risk and ensures no single investment can significantly impact your portfolio.',
      difficulty: 'Intermediate',
      duration: '12 min read'
    },
    {
      title: 'Emotional Trading',
      description: 'Control emotions and avoid common trading mistakes.',
      icon: 'psychology',
      content: 'Emotional trading often leads to poor decisions like buying high, selling low, or overtrading. Developing discipline and following a trading plan helps avoid these common pitfalls.',
      difficulty: 'Beginner',
      duration: '10 min read'
    }
  ];

  // Learning resources
  learningResources = [
    {
      title: 'Video Tutorials',
      description: 'Step-by-step video guides for beginners',
      icon: 'play_circle',
      type: 'video',
      count: 25,
      duration: '2-15 min each'
    },
    {
      title: 'Interactive Courses',
      description: 'Hands-on learning with real market data',
      icon: 'school',
      type: 'course',
      count: 8,
      duration: '2-4 hours each'
    },
    {
      title: 'Webinars',
      description: 'Live sessions with market experts',
      icon: 'live_tv',
      type: 'webinar',
      count: 12,
      duration: '45-60 min each'
    },
    {
      title: 'Practice Trading',
      description: 'Risk-free trading with virtual money',
      icon: 'casino',
      type: 'simulator',
      count: 1,
      duration: 'Unlimited'
    }
  ];

  // Featured articles
  featuredArticles = [
    {
      title: 'How to Start Investing with $1,000',
      summary: 'A beginner\'s guide to getting started with a small investment amount.',
      author: 'Market Experts',
      date: '2024-01-15',
      readTime: '8 min',
      category: 'Beginner'
    },
    {
      title: 'Understanding Market Volatility',
      summary: 'Why markets fluctuate and how to navigate volatile periods.',
      author: 'Financial Analysts',
      date: '2024-01-12',
      readTime: '12 min',
      category: 'Intermediate'
    },
    {
      title: 'Building a Dividend Portfolio',
      summary: 'Strategies for creating a portfolio focused on dividend income.',
      author: 'Investment Advisors',
      date: '2024-01-10',
      readTime: '15 min',
      category: 'Advanced'
    }
  ];

  selectedTopic: any = null;
  showTopicDetails = false;
  selectedCategory = 'basics';

  selectTopic(topic: any) {
    this.selectedTopic = topic;
    this.showTopicDetails = true;
  }

  closeTopicDetails() {
    this.showTopicDetails = false;
    this.selectedTopic = null;
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  getDifficultyColor(difficulty: string): string {
    const colors = {
      'Beginner': 'success',
      'Intermediate': 'warn',
      'Advanced': 'accent'
    };
    return colors[difficulty as keyof typeof colors] || 'primary';
  }

  getCategoryTopics(): any[] {
    switch (this.selectedCategory) {
      case 'basics':
        return this.marketBasics;
      case 'trading':
        return this.tradingEducation;
      case 'risk':
        return this.riskManagement;
      default:
        return this.marketBasics;
    }
  }

  getCategoryTitle(): string {
    const titles = {
      'basics': 'Market Basics',
      'trading': 'Trading Education',
      'risk': 'Risk Management'
    };
    return titles[this.selectedCategory as keyof typeof titles] || 'Market Basics';
  }
} 