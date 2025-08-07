import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { Router } from '@angular/router';

import {
  User,
  LoginForm,
  RegisterForm,
  ForgotPasswordForm,
  ResetPasswordForm,
  KYCForm,
  LoginResponse,
  RegisterResponse,
  PasswordResetResponse,
  AuthResponse,
  AccountTypeInfo,
  AccountType
} from '../models/auth.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  private readonly API_BASE_URL = '/api/auth'; // Replace with actual API URL
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'current_user';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.loadStoredUser();
  }

  // Get current user
  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  // Get authentication status
  get isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  // Get stored token
  get token(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  // Login
  login(loginData: LoginForm): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_BASE_URL}/login`, loginData)
      .pipe(
        tap(response => {
          if (response.success && response.token && response.user) {
            this.setAuthData(response.token, response.user);
          }
        }),
        catchError(error => this.handleError(error))
      );
  }

  // Register
  register(registerData: RegisterForm): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(`${this.API_BASE_URL}/register`, registerData)
      .pipe(
        catchError(error => this.handleError(error))
      );
  }

  // Forgot password
  forgotPassword(email: string): Observable<PasswordResetResponse> {
    return this.http.post<PasswordResetResponse>(`${this.API_BASE_URL}/forgot-password`, { email })
      .pipe(
        catchError(error => this.handleError(error))
      );
  }

  // Reset password
  resetPassword(resetData: ResetPasswordForm, token: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_BASE_URL}/reset-password`, {
      ...resetData,
      token
    }).pipe(
      catchError(error => this.handleError(error))
    );
  }

  // Submit KYC
  submitKYC(kycData: KYCForm): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_BASE_URL}/kyc`, kycData)
      .pipe(
        catchError(error => this.handleError(error))
      );
  }

  // Verify two-factor authentication
  verifyTwoFactor(code: string, token: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_BASE_URL}/verify-2fa`, { code, token })
      .pipe(
        tap(response => {
          if (response.success && response.token && response.user) {
            this.setAuthData(response.token, response.user);
          }
        }),
        catchError(error => this.handleError(error))
      );
  }

  // Logout
  logout(): void {
    this.clearAuthData();
    this.router.navigate(['/auth/login']);
  }

  // Check if user is authenticated
  checkAuthStatus(): Observable<boolean> {
    if (!this.token) {
      return of(false);
    }

    return this.http.get<AuthResponse>(`${this.API_BASE_URL}/verify`)
      .pipe(
        map(response => {
          if (response.success && response.user) {
            this.currentUserSubject.next(response.user);
            this.isAuthenticatedSubject.next(true);
            return true;
          } else {
            this.clearAuthData();
            return false;
          }
        }),
        catchError(() => {
          this.clearAuthData();
          return of(false);
        })
      );
  }

  // Get account types
  getAccountTypes(): Observable<AccountTypeInfo[]> {
    // Mock data - replace with actual API call
    const accountTypes: AccountTypeInfo[] = [
      {
        id: AccountType.INDIVIDUAL,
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
        id: AccountType.CORPORATE,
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
        id: AccountType.JOINT,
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
        id: AccountType.IRA,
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

    return of(accountTypes);
  }

  // Mock methods for development
  mockLogin(loginData: LoginForm): Observable<LoginResponse> {
    // Simulate API delay
    return of({
      success: true,
      message: 'Login successful',
      token: 'mock-jwt-token',
      user: {
        id: '1',
        email: loginData.email,
        username: 'demo_user',
        firstName: 'Demo',
        lastName: 'User',
        phoneNumber: '+1234567890',
        dateOfBirth: new Date('1990-01-01'),
        nationality: 'US',
        accountType: AccountType.INDIVIDUAL,
        isVerified: true,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      requiresTwoFactor: loginData.email === 'demo@example.com'
    }).pipe(
      tap(response => {
        if (response.success && response.token && response.user) {
          this.setAuthData(response.token, response.user);
        }
      })
    );
  }

  mockRegister(registerData: RegisterForm): Observable<RegisterResponse> {
    return of({
      success: true,
      message: 'Registration successful! Please check your email for verification.',
      requiresKYC: true,
      kycUrl: '/auth/kyc-verification'
    });
  }

  mockForgotPassword(email: string): Observable<PasswordResetResponse> {
    return of({
      success: true,
      message: 'Password reset email sent! Please check your inbox.',
      emailSent: true,
      resetToken: 'mock-reset-token'
    });
  }

  mockResetPassword(resetData: ResetPasswordForm, token: string): Observable<AuthResponse> {
    return of({
      success: true,
      message: 'Password reset successful! You can now login with your new password.'
    });
  }

  mockSubmitKYC(kycData: KYCForm): Observable<AuthResponse> {
    return of({
      success: true,
      message: 'KYC verification submitted successfully! We will review your documents within 24-48 hours.'
    });
  }

  // Private helper methods
  private setAuthData(token: string, user: User): void {
    localStorage.setItem(this.TOKEN_KEY, token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    this.currentUserSubject.next(user);
    this.isAuthenticatedSubject.next(true);
  }

  private clearAuthData(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  private loadStoredUser(): void {
    const storedUser = localStorage.getItem(this.USER_KEY);
    if (storedUser && this.token) {
      try {
        const user = JSON.parse(storedUser);
        this.currentUserSubject.next(user);
        this.isAuthenticatedSubject.next(true);
      } catch (error) {
        this.clearAuthData();
      }
    }
  }

  private handleError(error: any): Observable<never> {
    console.error('Auth service error:', error);
    return throwError(() => error);
  }
} 