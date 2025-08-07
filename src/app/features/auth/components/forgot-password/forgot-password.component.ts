import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent {
  forgotPasswordForm: FormGroup;
  isLoading = false;
  emailSent = false;
  verificationCode = '';
  showVerificationForm = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      verificationCode: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]],
      newPassword: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const newPassword = form.get('newPassword');
    const confirmPassword = form.get('confirmPassword');
    
    if (newPassword && confirmPassword && newPassword.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    
    return null;
  }

  onSubmit() {
    if (this.forgotPasswordForm.get('email')?.valid) {
      this.isLoading = true;
      
      // Simulate API call to send reset email
      setTimeout(() => {
        this.isLoading = false;
        this.emailSent = true;
        this.showVerificationForm = true;
        this.snackBar.open('Password reset email sent! Please check your inbox.', 'Close', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });
      }, 2000);
    } else {
      this.forgotPasswordForm.get('email')?.markAsTouched();
    }
  }

  onVerifyCode() {
    if (this.forgotPasswordForm.get('verificationCode')?.valid) {
      this.isLoading = true;
      
      // Simulate verification
      setTimeout(() => {
        this.isLoading = false;
        this.snackBar.open('Verification code accepted! Please enter your new password.', 'Close', {
          duration: 3000
        });
      }, 1500);
    } else {
      this.forgotPasswordForm.get('verificationCode')?.markAsTouched();
    }
  }

  onResetPassword() {
    if (this.forgotPasswordForm.get('newPassword')?.valid && 
        this.forgotPasswordForm.get('confirmPassword')?.valid) {
      this.isLoading = true;
      
      // Simulate password reset
      setTimeout(() => {
        this.isLoading = false;
        this.snackBar.open('Password reset successful! You can now login with your new password.', 'Close', {
          duration: 5000
        });
        this.router.navigate(['/auth/login']);
      }, 2000);
    } else {
      this.markFormGroupTouched();
    }
  }

  resendCode() {
    this.isLoading = true;
    
    setTimeout(() => {
      this.isLoading = false;
      this.snackBar.open('New verification code sent!', 'Close', {
        duration: 3000
      });
    }, 1500);
  }

  backToLogin() {
    this.router.navigate(['/auth/login']);
  }

  private markFormGroupTouched() {
    Object.keys(this.forgotPasswordForm.controls).forEach(key => {
      const control = this.forgotPasswordForm.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(field: string): string {
    const control = this.forgotPasswordForm.get(field);
    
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
    
    if (control?.hasError('maxlength')) {
      const maxLength = control.errors?.['maxlength']?.requiredLength;
      return `${field.charAt(0).toUpperCase() + field.slice(1)} must be at most ${maxLength} characters`;
    }
    
    if (control?.hasError('pattern') && field === 'newPassword') {
      return 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character';
    }
    
    if (control?.hasError('passwordMismatch')) {
      return 'Passwords do not match';
    }
    
    return '';
  }
} 