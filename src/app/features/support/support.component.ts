import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-support',
  templateUrl: './support.component.html',
  styleUrls: ['./support.component.scss']
})
export class SupportComponent {
  // Contact options
  contactOptions = [
    {
      title: 'Live Chat',
      description: 'Get instant help from our support team',
      icon: 'chat',
      availability: '24/7',
      responseTime: 'Instant',
      action: 'Start Chat'
    },
    {
      title: 'Phone Support',
      description: 'Speak directly with our experts',
      icon: 'phone',
      availability: 'Mon-Fri 9AM-6PM ET',
      responseTime: 'Immediate',
      action: 'Call Now'
    },
    {
      title: 'Email Support',
      description: 'Send us a detailed message',
      icon: 'email',
      availability: '24/7',
      responseTime: 'Within 24 hours',
      action: 'Send Email'
    }
  ];

  // Support categories
  supportCategories = [
    {
      category: 'Account Issues',
      icon: 'account_circle',
      description: 'Login, registration, and account management',
      subcategories: ['Login Problems', 'Password Reset', 'Account Verification', 'Profile Updates']
    },
    {
      category: 'Trading Support',
      icon: 'trending_up',
      description: 'Order placement, execution, and trading platform',
      subcategories: ['Order Issues', 'Platform Problems', 'Trading Errors', 'Market Data']
    },
    {
      category: 'Funding & Withdrawals',
      icon: 'account_balance',
      description: 'Deposits, withdrawals, and payment methods',
      subcategories: ['Deposit Issues', 'Withdrawal Problems', 'Payment Methods', 'Transaction History']
    },
    {
      category: 'Technical Issues',
      icon: 'build',
      description: 'Website, app, and technical problems',
      subcategories: ['Website Issues', 'Mobile App', 'Performance', 'Browser Problems']
    },
    {
      category: 'General Inquiries',
      icon: 'help',
      description: 'General questions and information',
      subcategories: ['Product Information', 'Pricing', 'Features', 'General Questions']
    }
  ];

  // FAQ items
  faqItems = [
    {
      question: 'How do I reset my password?',
      answer: 'You can reset your password by clicking the "Forgot Password" link on the login page. You\'ll receive an email with instructions to create a new password.',
      category: 'Account Issues'
    },
    {
      question: 'What are the trading hours?',
      answer: 'Regular market hours are 9:30 AM to 4:00 PM Eastern Time, Monday through Friday. We also offer pre-market and after-hours trading.',
      category: 'Trading Support'
    },
    {
      question: 'How long do deposits take to process?',
      answer: 'Bank transfers typically take 1-3 business days, while wire transfers are usually processed same-day if submitted before 3 PM ET.',
      category: 'Funding & Withdrawals'
    },
    {
      question: 'Is my account secure?',
      answer: 'Yes, we use industry-standard encryption and security measures to protect your account and personal information.',
      category: 'Account Issues'
    },
    {
      question: 'How do I place a trade?',
      answer: 'To place a trade, navigate to the trading platform, search for the stock symbol, select buy or sell, choose your order type, and enter the quantity.',
      category: 'Trading Support'
    }
  ];

  // Support ticket form
  ticketForm: FormGroup;
  selectedCategory = '';
  selectedSubcategory = '';
  showTicketForm = false;
  showDocumentUpload = false;
  uploadedFiles: File[] = [];

  constructor(private fb: FormBuilder) {
    this.ticketForm = this.fb.group({
      category: ['', Validators.required],
      subcategory: ['', Validators.required],
      subject: ['', [Validators.required, Validators.minLength(10)]],
      description: ['', [Validators.required, Validators.minLength(50)]],
      priority: ['medium', Validators.required],
      contactMethod: ['email', Validators.required]
    });
  }

  // Contact methods
  startLiveChat() {
    // Placeholder for live chat integration
    console.log('Starting live chat...');
  }

  callSupport() {
    // Placeholder for phone support
    console.log('Calling support...');
  }

  sendEmail() {
    // Placeholder for email support
    console.log('Sending email...');
  }

  // Support ticket methods
  selectCategory(category: string) {
    this.selectedCategory = category;
    this.selectedSubcategory = '';
    this.ticketForm.patchValue({ category });
  }

  selectSubcategory(subcategory: string) {
    this.selectedSubcategory = subcategory;
    this.ticketForm.patchValue({ subcategory });
  }

  showTicketFormModal() {
    this.showTicketForm = true;
  }

  closeTicketForm() {
    this.showTicketForm = false;
    this.ticketForm.reset();
    this.selectedCategory = '';
    this.selectedSubcategory = '';
  }

  submitTicket() {
    if (this.ticketForm.valid) {
      // Placeholder for ticket submission
      console.log('Submitting ticket:', this.ticketForm.value);
      this.closeTicketForm();
    } else {
      this.markFormGroupTouched();
    }
  }

  // Document upload methods
  showDocumentUploadModal() {
    this.showDocumentUpload = true;
  }

  closeDocumentUpload() {
    this.showDocumentUpload = false;
    this.uploadedFiles = [];
  }

  onFileSelected(event: any) {
    const files = event.target.files;
    if (files) {
      for (let i = 0; i < files.length; i++) {
        this.uploadedFiles.push(files[i]);
      }
    }
  }

  removeFile(file: File) {
    const index = this.uploadedFiles.indexOf(file);
    if (index > -1) {
      this.uploadedFiles.splice(index, 1);
    }
  }

  uploadDocuments() {
    // Placeholder for document upload
    console.log('Uploading documents:', this.uploadedFiles);
    this.closeDocumentUpload();
  }

  // Utility methods
  markFormGroupTouched() {
    Object.keys(this.ticketForm.controls).forEach(key => {
      const control = this.ticketForm.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(controlName: string): string {
    const control = this.ticketForm.get(controlName);
    if (control?.hasError('required')) {
      return `${controlName.charAt(0).toUpperCase() + controlName.slice(1)} is required`;
    }
    if (control?.hasError('minlength')) {
      const requiredLength = control.getError('minlength').requiredLength;
      return `${controlName.charAt(0).toUpperCase() + controlName.slice(1)} must be at least ${requiredLength} characters`;
    }
    return '';
  }

  getSubcategories(): string[] {
    const category = this.supportCategories.find(cat => cat.category === this.selectedCategory);
    return category ? category.subcategories : [];
  }

  getPriorityColor(priority: string): string {
    const colors = {
      'low': 'success',
      'medium': 'warn',
      'high': 'accent'
    };
    return colors[priority as keyof typeof colors] || 'primary';
  }

  getFileSize(file: File): string {
    const sizeInMB = file.size / (1024 * 1024);
    return sizeInMB < 1 ? `${(file.size / 1024).toFixed(1)} KB` : `${sizeInMB.toFixed(1)} MB`;
  }
} 