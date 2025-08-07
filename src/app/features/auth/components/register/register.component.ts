import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  registerForm: FormGroup;
  isLoading = false;
  showPassword = false;
  showConfirmPassword = false;
  currentStep = 1;
  totalSteps = 3;

  accountTypes = [
    { id: 'individual', name: 'Individual Account', description: 'Personal trading account for individual investors' },
    { id: 'corporate', name: 'Corporate Account', description: 'Business account for companies and institutions' },
    { id: 'joint', name: 'Joint Account', description: 'Shared account for multiple individuals' },
    { id: 'ira', name: 'IRA Account', description: 'Individual Retirement Account for tax advantages' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.registerForm = this.fb.group({
      // Step 1: Basic Information
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\+?[\d\s\-\(\)]+$/)]],
      dateOfBirth: ['', [Validators.required]],
      
      // Step 2: Account Details
      accountType: ['individual', [Validators.required]],
      username: ['', [Validators.required, Validators.minLength(4), Validators.pattern(/^[a-zA-Z0-9_]+$/)]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)]],
      confirmPassword: ['', [Validators.required]],
      
      // Step 3: Terms and Verification
      acceptTerms: [false, [Validators.requiredTrue]],
      acceptPrivacy: [false, [Validators.requiredTrue]],
      marketingConsent: [false]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    
    return null;
  }

  nextStep() {
    if (this.isStepValid(this.currentStep)) {
      this.currentStep++;
    } else {
      this.markCurrentStepTouched();
    }
  }

  previousStep() {
    this.currentStep--;
  }

  isStepValid(step: number): boolean {
    const stepControls = this.getStepControls(step);
    return stepControls.every(controlName => {
      const control = this.registerForm.get(controlName);
      return control ? control.valid : false;
    });
  }

  getStepControls(step: number): string[] {
    switch (step) {
      case 1:
        return ['firstName', 'lastName', 'email', 'phone', 'dateOfBirth'];
      case 2:
        return ['accountType', 'username', 'password', 'confirmPassword'];
      case 3:
        return ['acceptTerms', 'acceptPrivacy'];
      default:
        return [];
    }
  }

  markCurrentStepTouched() {
    const stepControls = this.getStepControls(this.currentStep);
    stepControls.forEach(controlName => {
      const control = this.registerForm.get(controlName);
      control?.markAsTouched();
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      
      // Simulate API call
      setTimeout(() => {
        this.isLoading = false;
        this.snackBar.open('Registration successful! Please check your email for verification.', 'Close', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });
        this.router.navigate(['/auth/kyc-verification']);
      }, 3000);
    } else {
      this.markFormGroupTouched();
    }
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  getSelectedAccountTypeName(): string {
    const accountType = this.accountTypes.find(type => type.id === this.registerForm.get('accountType')?.value);
    return accountType ? accountType.name : '';
  }

  getSelectedAccountTypeDescription(): string {
    const accountType = this.accountTypes.find(type => type.id === this.registerForm.get('accountType')?.value);
    return accountType ? accountType.description : '';
  }

  getAccountTypeDescription(typeId: string): string {
    const accountType = this.accountTypes.find(type => type.id === typeId);
    return accountType ? accountType.description : '';
  }

  private markFormGroupTouched() {
    Object.keys(this.registerForm.controls).forEach(key => {
      const control = this.registerForm.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(field: string): string {
    const control = this.registerForm.get(field);
    
    if (control?.hasError('required')) {
      return `${field.charAt(0).toUpperCase() + field.slice(1)} is required`;
    }
    
    if (control?.hasError('email')) {
      return 'Please enter a valid email address';
    }
    
    if (control?.hasError('minlength')) {
      const minLength = control.errors?.['minlength']?.requiredLength;
      return `${field.charAt(0).toUpperCase() + field.slice(1)} must be at least ${minLength} characters`;
    }
    
    if (control?.hasError('pattern')) {
      if (field === 'phone') {
        return 'Please enter a valid phone number';
      }
      if (field === 'username') {
        return 'Username can only contain letters, numbers, and underscores';
      }
      if (field === 'password') {
        return 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character';
      }
    }
    
    if (control?.hasError('passwordMismatch')) {
      return 'Passwords do not match';
    }
    
    return '';
  }

  getStepProgress(): number {
    return (this.currentStep / this.totalSteps) * 100;
  }
} 