// User-related interfaces
export interface User {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  dateOfBirth: Date;
  nationality: string;
  accountType: AccountType;
  isVerified: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  userId: string;
  address: Address;
  employment: EmploymentInfo;
  investment: InvestmentProfile;
  kycStatus: KYCStatus;
  documents: Document[];
}

// Account types
export enum AccountType {
  INDIVIDUAL = 'individual',
  CORPORATE = 'corporate',
  JOINT = 'joint',
  IRA = 'ira'
}

export interface AccountTypeInfo {
  id: AccountType;
  name: string;
  description: string;
  icon: string;
  color: string;
  features: string[];
  requirements: string[];
  fees: FeeStructure;
}

// Address information
export interface Address {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

// Employment information
export interface EmploymentInfo {
  status: EmploymentStatus;
  employerName?: string;
  jobTitle?: string;
  annualIncome: IncomeRange;
}

export enum EmploymentStatus {
  EMPLOYED = 'employed',
  SELF_EMPLOYED = 'self_employed',
  UNEMPLOYED = 'unemployed',
  STUDENT = 'student',
  RETIRED = 'retired'
}

export enum IncomeRange {
  UNDER_25000 = 'under_25000',
  _25000_50000 = '25000_50000',
  _50000_100000 = '50000_100000',
  _100000_250000 = '100000_250000',
  OVER_250000 = 'over_250000'
}

// Investment profile
export interface InvestmentProfile {
  experience: InvestmentExperience;
  goals: string;
  riskTolerance: RiskTolerance;
}

export enum InvestmentExperience {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced',
  EXPERT = 'expert'
}

export enum RiskTolerance {
  CONSERVATIVE = 'conservative',
  MODERATE = 'moderate',
  AGGRESSIVE = 'aggressive'
}

// KYC and verification
export enum KYCStatus {
  PENDING = 'pending',
  SUBMITTED = 'submitted',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}

export interface Document {
  id: string;
  type: DocumentType;
  fileName: string;
  fileSize: number;
  uploadDate: Date;
  status: DocumentStatus;
  url?: string;
}

export enum DocumentType {
  ID_DOCUMENT = 'idDocument',
  ADDRESS_DOCUMENT = 'addressDocument',
  ADDITIONAL_DOCUMENT = 'additionalDocument'
}

export enum DocumentStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}

// Fee structure
export interface FeeStructure {
  commission: string;
  platform: string;
  withdrawal: string;
  inactivity: string;
  iraMaintenance?: string;
}

// Form interfaces
export interface LoginForm {
  email: string;
  password: string;
  rememberMe: boolean;
  twoFactorCode?: string;
}

export interface RegisterForm {
  // Step 1: Basic Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  
  // Step 2: Account Details
  accountType: AccountType;
  username: string;
  password: string;
  confirmPassword: string;
  
  // Step 3: Terms and Verification
  acceptTerms: boolean;
  acceptPrivacy: boolean;
  marketingConsent: boolean;
}

export interface ForgotPasswordForm {
  email: string;
  verificationCode?: string;
  newPassword?: string;
  confirmPassword?: string;
}

export interface ResetPasswordForm {
  password: string;
  confirmPassword: string;
}

export interface KYCForm {
  // Personal Information
  fullName: string;
  dateOfBirth: Date;
  nationality: string;
  passportNumber: string;
  
  // Address Information
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phoneNumber: string;
  email: string;
  
  // Employment Information
  employmentStatus: EmploymentStatus;
  employerName?: string;
  jobTitle?: string;
  annualIncome: IncomeRange;
  
  // Investment Information
  investmentExperience: InvestmentExperience;
  investmentGoals: string;
  riskTolerance: RiskTolerance;
  
  // Document Upload
  idDocument: string;
  addressDocument: string;
  additionalDocument?: string;
  
  // Terms and Declarations
  acceptTerms: boolean;
  confirmAccuracy: boolean;
  consentToVerification: boolean;
}

// API response interfaces
export interface AuthResponse {
  success: boolean;
  message: string;
  data?: any;
  token?: string;
  user?: User;
}

export interface LoginResponse extends AuthResponse {
  requiresTwoFactor: boolean;
  twoFactorToken?: string;
}

export interface RegisterResponse extends AuthResponse {
  requiresKYC: boolean;
  kycUrl?: string;
}

export interface PasswordResetResponse extends AuthResponse {
  emailSent: boolean;
  resetToken?: string;
}

// Error interfaces
export interface AuthError {
  code: string;
  message: string;
  field?: string;
}

export interface ValidationError {
  field: string;
  message: string;
} 