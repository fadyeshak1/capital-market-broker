import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-account-types',
  templateUrl: './account-types.component.html',
  styleUrls: ['./account-types.component.scss']
})
export class AccountTypesComponent {
  selectedAccountType: string = '';

  accountTypes = [
    {
      id: 'individual',
      name: 'Individual Account',
      description: 'Personal trading account for individual investors',
      icon: 'person',
      color: '#2196F3',
      features: [
        'Personal trading and investment',
        'Access to all trading instruments',
        'Real-time market data',
        'Mobile and web trading platforms',
        '24/7 customer support',
        'Educational resources and tools'
      ],
      requirements: [
        'Valid government-issued ID',
        'Proof of address',
        'Minimum age: 18 years',
        'KYC verification required'
      ],
      fees: {
        commission: '0.1% per trade',
        platform: 'Free',
        withdrawal: '$25 per withdrawal',
        inactivity: '$10/month after 12 months'
      }
    },
    {
      id: 'corporate',
      name: 'Corporate Account',
      description: 'Business account for companies and institutions',
      icon: 'business',
      color: '#4CAF50',
      features: [
        'Multi-user access and permissions',
        'Advanced trading tools and analytics',
        'Dedicated account manager',
        'Priority customer support',
        'Custom reporting and statements',
        'API access for automated trading'
      ],
      requirements: [
        'Business registration documents',
        'Corporate bank account',
        'Authorized signatory verification',
        'Business license (if applicable)',
        'Enhanced KYC verification'
      ],
      fees: {
        commission: '0.05% per trade',
        platform: 'Free',
        withdrawal: '$50 per withdrawal',
        inactivity: '$25/month after 6 months'
      }
    },
    {
      id: 'joint',
      name: 'Joint Account',
      description: 'Shared account for multiple individuals',
      icon: 'group',
      color: '#FF9800',
      features: [
        'Shared ownership and access',
        'Multiple authorized users',
        'Joint decision making',
        'Shared profits and losses',
        'Family or partnership trading',
        'Flexible withdrawal permissions'
      ],
      requirements: [
        'All joint owners must be 18+',
        'Valid IDs for all account holders',
        'Joint bank account verification',
        'Partnership agreement (recommended)',
        'KYC verification for all parties'
      ],
      fees: {
        commission: '0.1% per trade',
        platform: 'Free',
        withdrawal: '$25 per withdrawal',
        inactivity: '$10/month after 12 months'
      }
    },
    {
      id: 'ira',
      name: 'IRA Account',
      description: 'Individual Retirement Account for tax advantages',
      icon: 'account_balance',
      color: '#9C27B0',
      features: [
        'Tax-deferred or tax-free growth',
        'Traditional and Roth IRA options',
        'Retirement-focused investment tools',
        'Automatic contribution scheduling',
        'Required minimum distribution (RMD) tracking',
        'Estate planning benefits'
      ],
      requirements: [
        'Valid government-issued ID',
        'Proof of address',
        'Social Security Number',
        'Income verification for Roth IRA',
        'Age verification (under 70.5 for Traditional)'
      ],
      fees: {
        commission: '0.1% per trade',
        platform: 'Free',
        withdrawal: '$25 per withdrawal',
        inactivity: '$10/month after 12 months',
        iraMaintenance: '$50/year'
      }
    }
  ];

  constructor(private router: Router) {}

  selectAccountType(accountType: string) {
    this.selectedAccountType = accountType;
  }

  proceedToRegistration() {
    if (this.selectedAccountType) {
      this.router.navigate(['/auth/register'], { 
        queryParams: { accountType: this.selectedAccountType } 
      });
    }
  }

  getSelectedAccount() {
    return this.accountTypes.find(type => type.id === this.selectedAccountType);
  }

  compareAccounts() {
    // Navigate to comparison page or show comparison modal
    console.log('Compare accounts functionality');
  }

  contactSupport() {
    this.router.navigate(['/support']);
  }
} 