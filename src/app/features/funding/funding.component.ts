import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-funding',
  templateUrl: './funding.component.html',
  styleUrls: ['./funding.component.scss']
})
export class FundingComponent {
  // Account balance information
  accountBalance = {
    totalBalance: 25750.00,
    availableBalance: 15250.00,
    pendingDeposits: 2500.00,
    pendingWithdrawals: 1000.00,
    buyingPower: 45250.00
  };

  // Supported payment methods
  paymentMethods = [
    {
      type: 'Bank Transfer',
      icon: 'account_balance',
      description: 'Direct bank transfer (ACH)',
      processingTime: '1-3 business days',
      minAmount: 10.00,
      maxAmount: 100000.00,
      fees: 'Free',
      status: 'active'
    },
    {
      type: 'Wire Transfer',
      icon: 'account_balance_wallet',
      description: 'Same-day wire transfer',
      processingTime: 'Same day (before 3 PM ET)',
      minAmount: 100.00,
      maxAmount: 500000.00,
      fees: '$25 per transfer',
      status: 'active'
    },
    {
      type: 'Credit/Debit Card',
      icon: 'credit_card',
      description: 'Instant card payment',
      processingTime: 'Instant',
      minAmount: 10.00,
      maxAmount: 10000.00,
      fees: '2.5% processing fee',
      status: 'active'
    },
    {
      type: 'PayPal',
      icon: 'payment',
      description: 'PayPal account transfer',
      processingTime: '1-2 business days',
      minAmount: 10.00,
      maxAmount: 50000.00,
      fees: '1.5% processing fee',
      status: 'active'
    }
  ];

  // Recent transactions
  recentTransactions = [
    {
      id: 'TXN-001',
      type: 'Deposit',
      method: 'Bank Transfer',
      amount: 5000.00,
      status: 'Completed',
      date: '2024-01-15',
      time: '14:30',
      reference: 'ACH-123456789'
    },
    {
      id: 'TXN-002',
      type: 'Withdrawal',
      method: 'Wire Transfer',
      amount: 2500.00,
      status: 'Processing',
      date: '2024-01-14',
      time: '11:15',
      reference: 'WIRE-987654321'
    },
    {
      id: 'TXN-003',
      type: 'Deposit',
      method: 'Credit Card',
      amount: 1000.00,
      status: 'Completed',
      date: '2024-01-13',
      time: '09:45',
      reference: 'CC-456789123'
    },
    {
      id: 'TXN-004',
      type: 'Withdrawal',
      method: 'Bank Transfer',
      amount: 750.00,
      status: 'Pending',
      date: '2024-01-12',
      time: '16:20',
      reference: 'ACH-789123456'
    },
    {
      id: 'TXN-005',
      type: 'Deposit',
      method: 'PayPal',
      amount: 500.00,
      status: 'Completed',
      date: '2024-01-11',
      time: '13:10',
      reference: 'PP-321654987'
    }
  ];

  // Bank accounts
  linkedAccounts = [
    {
      id: 'BANK-001',
      bankName: 'Chase Bank',
      accountType: 'Checking',
      lastFour: '1234',
      status: 'verified',
      isDefault: true
    },
    {
      id: 'BANK-002',
      bankName: 'Bank of America',
      accountType: 'Savings',
      lastFour: '5678',
      status: 'verified',
      isDefault: false
    }
  ];

  // Forms
  depositForm: FormGroup;
  withdrawalForm: FormGroup;
  addAccountForm: FormGroup;

  // UI state
  showDepositForm = false;
  showWithdrawalForm = false;
  showAddAccountForm = false;
  selectedPaymentMethod: any = null;

  constructor(private fb: FormBuilder) {
    this.depositForm = this.fb.group({
      amount: ['', [Validators.required, Validators.min(10)]],
      paymentMethod: ['', Validators.required],
      bankAccount: ['', Validators.required],
      description: ['']
    });

    this.withdrawalForm = this.fb.group({
      amount: ['', [Validators.required, Validators.min(10)]],
      paymentMethod: ['', Validators.required],
      bankAccount: ['', Validators.required],
      description: ['']
    });

    this.addAccountForm = this.fb.group({
      bankName: ['', Validators.required],
      accountType: ['', Validators.required],
      accountNumber: ['', [Validators.required, Validators.minLength(8)]],
      routingNumber: ['', [Validators.required, Validators.minLength(9)]],
      accountHolderName: ['', Validators.required]
    });
  }

  // Deposit methods
  showDepositModal() {
    this.showDepositForm = true;
  }

  closeDepositForm() {
    this.showDepositForm = false;
    this.depositForm.reset();
    this.selectedPaymentMethod = null;
  }

  selectPaymentMethod(method: any) {
    this.selectedPaymentMethod = method;
    this.depositForm.patchValue({ paymentMethod: method.type });
  }

  submitDeposit() {
    if (this.depositForm.valid) {
      // Placeholder for deposit submission
      console.log('Submitting deposit:', this.depositForm.value);
      this.closeDepositForm();
    } else {
      this.markFormGroupTouched(this.depositForm);
    }
  }

  // Withdrawal methods
  showWithdrawalModal() {
    this.showWithdrawalForm = true;
  }

  closeWithdrawalForm() {
    this.showWithdrawalForm = false;
    this.withdrawalForm.reset();
    this.selectedPaymentMethod = null;
  }

  submitWithdrawal() {
    if (this.withdrawalForm.valid) {
      const amount = this.withdrawalForm.get('amount')?.value;
      if (amount > this.accountBalance.availableBalance) {
        // Handle insufficient funds
        return;
      }
      // Placeholder for withdrawal submission
      console.log('Submitting withdrawal:', this.withdrawalForm.value);
      this.closeWithdrawalForm();
    } else {
      this.markFormGroupTouched(this.withdrawalForm);
    }
  }

  // Bank account methods
  showAddAccountModal() {
    this.showAddAccountForm = true;
  }

  closeAddAccountForm() {
    this.showAddAccountForm = false;
    this.addAccountForm.reset();
  }

  submitAddAccount() {
    if (this.addAccountForm.valid) {
      // Placeholder for adding bank account
      console.log('Adding bank account:', this.addAccountForm.value);
      this.closeAddAccountForm();
    } else {
      this.markFormGroupTouched(this.addAccountForm);
    }
  }

  removeAccount(accountId: string) {
    // Placeholder for removing bank account
    console.log('Removing account:', accountId);
  }

  setDefaultAccount(accountId: string) {
    // Placeholder for setting default account
    console.log('Setting default account:', accountId);
  }

  // Utility methods
  markFormGroupTouched(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(controlName: string, formGroup: FormGroup): string {
    const control = formGroup.get(controlName);
    if (control?.hasError('required')) {
      return `${controlName.charAt(0).toUpperCase() + controlName.slice(1)} is required`;
    }
    if (control?.hasError('min')) {
      const minValue = control.getError('min').min;
      return `Minimum amount is $${minValue}`;
    }
    if (control?.hasError('minlength')) {
      const requiredLength = control.getError('minlength').requiredLength;
      return `${controlName.charAt(0).toUpperCase() + controlName.slice(1)} must be at least ${requiredLength} characters`;
    }
    return '';
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  }

  getStatusColor(status: string): string {
    const colors = {
      'Completed': 'success',
      'Processing': 'warn',
      'Pending': 'accent',
      'Failed': 'warn'
    };
    return colors[status as keyof typeof colors] || 'primary';
  }

  getTransactionIcon(type: string): string {
    return type === 'Deposit' ? 'arrow_downward' : 'arrow_upward';
  }

  getAccountStatusColor(status: string): string {
    return status === 'verified' ? 'success' : 'warn';
  }

  getAvailablePaymentMethods(): any[] {
    return this.paymentMethods.filter(method => method.status === 'active');
  }

  getAvailableBankAccounts(): any[] {
    return this.linkedAccounts.filter(account => account.status === 'verified');
  }

  calculateFee(amount: number, method: any): number {
    if (method.fees === 'Free') return 0;
    if (method.fees.includes('%')) {
      const percentage = parseFloat(method.fees.replace('%', ''));
      return (amount * percentage) / 100;
    }
    if (method.fees.includes('$')) {
      return parseFloat(method.fees.replace('$', ''));
    }
    return 0;
  }

  getEstimatedProcessingTime(method: any): string {
    return method.processingTime;
  }
} 