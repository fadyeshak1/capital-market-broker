import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-kyc-verification',
  templateUrl: './kyc-verification.component.html',
  styleUrls: ['./kyc-verification.component.scss']
})
export class KycVerificationComponent {
  kycForm: FormGroup;
  isLoading = false;
  currentStep = 1;
  totalSteps = 4;
  uploadedDocuments: { [key: string]: File } = {};

  documentTypes = [
    { id: 'passport', name: 'Passport', description: 'Valid passport with clear photo and details' },
    { id: 'national_id', name: 'National ID Card', description: 'Government-issued national identification card' },
    { id: 'drivers_license', name: 'Driver\'s License', description: 'Valid driver\'s license with photo' },
    { id: 'utility_bill', name: 'Utility Bill', description: 'Recent utility bill (electricity, water, gas) for address verification' },
    { id: 'bank_statement', name: 'Bank Statement', description: 'Recent bank statement showing your name and address' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.kycForm = this.fb.group({
      // Personal Information
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      dateOfBirth: ['', [Validators.required]],
      nationality: ['', [Validators.required]],
      passportNumber: ['', [Validators.required]],
      
      // Address Information
      addressLine1: ['', [Validators.required]],
      addressLine2: [''],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      postalCode: ['', [Validators.required]],
      country: ['', [Validators.required]],
      
      // Contact Information
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\+?[\d\s\-\(\)]+$/)]],
      email: ['', [Validators.required, Validators.email]],
      
      // Employment Information
      employmentStatus: ['', [Validators.required]],
      employerName: [''],
      jobTitle: [''],
      annualIncome: ['', [Validators.required]],
      
      // Investment Information
      investmentExperience: ['', [Validators.required]],
      investmentGoals: ['', [Validators.required]],
      riskTolerance: ['', [Validators.required]],
      
      // Document Upload
      idDocument: ['', [Validators.required]],
      addressDocument: ['', [Validators.required]],
      additionalDocument: [''],
      
      // Terms and Declarations
      acceptTerms: [false, [Validators.requiredTrue]],
      confirmAccuracy: [false, [Validators.requiredTrue]],
      consentToVerification: [false, [Validators.requiredTrue]]
    });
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
      const control = this.kycForm.get(controlName);
      return control ? control.valid : false;
    });
  }

  getStepControls(step: number): string[] {
    switch (step) {
      case 1:
        return ['fullName', 'dateOfBirth', 'nationality', 'passportNumber'];
      case 2:
        return ['addressLine1', 'city', 'state', 'postalCode', 'country', 'phoneNumber', 'email'];
      case 3:
        return ['employmentStatus', 'annualIncome', 'investmentExperience', 'investmentGoals', 'riskTolerance'];
      case 4:
        return ['idDocument', 'addressDocument', 'acceptTerms', 'confirmAccuracy', 'consentToVerification'];
      default:
        return [];
    }
  }

  markCurrentStepTouched() {
    const stepControls = this.getStepControls(this.currentStep);
    stepControls.forEach(controlName => {
      const control = this.kycForm.get(controlName);
      control?.markAsTouched();
    });
  }

  onFileSelected(event: any, documentType: string) {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
      if (!allowedTypes.includes(file.type)) {
        this.snackBar.open('Please upload only JPG, PNG, or PDF files.', 'Close', {
          duration: 3000
        });
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        this.snackBar.open('File size must be less than 5MB.', 'Close', {
          duration: 3000
        });
        return;
      }

      this.uploadedDocuments[documentType] = file;
      this.kycForm.get(documentType)?.setValue(file.name);
      
      this.snackBar.open(`${file.name} uploaded successfully!`, 'Close', {
        duration: 2000
      });
    }
  }

  removeFile(documentType: string) {
    delete this.uploadedDocuments[documentType];
    this.kycForm.get(documentType)?.setValue('');
  }

  onSubmit() {
    if (this.kycForm.valid) {
      this.isLoading = true;
      
      // Simulate KYC verification process
      setTimeout(() => {
        this.isLoading = false;
        this.snackBar.open('KYC verification submitted successfully! We will review your documents within 24-48 hours.', 'Close', {
          duration: 6000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });
        this.router.navigate(['/home']);
      }, 3000);
    } else {
      this.markFormGroupTouched();
    }
  }

  getDocumentTypeName(typeId: string): string {
    const docType = this.documentTypes.find(type => type.id === typeId);
    return docType ? docType.name : typeId;
  }

  getDocumentTypeDescription(typeId: string): string {
    const docType = this.documentTypes.find(type => type.id === typeId);
    return docType ? docType.description : '';
  }

  private markFormGroupTouched() {
    Object.keys(this.kycForm.controls).forEach(key => {
      const control = this.kycForm.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(field: string): string {
    const control = this.kycForm.get(field);
    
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
    
    if (control?.hasError('pattern') && field === 'phoneNumber') {
      return 'Please enter a valid phone number';
    }
    
    return '';
  }

  getStepProgress(): number {
    return (this.currentStep / this.totalSteps) * 100;
  }

  getEmploymentStatusOptions() {
    return [
      { value: 'employed', label: 'Employed' },
      { value: 'self_employed', label: 'Self-Employed' },
      { value: 'unemployed', label: 'Unemployed' },
      { value: 'student', label: 'Student' },
      { value: 'retired', label: 'Retired' }
    ];
  }

  getInvestmentExperienceOptions() {
    return [
      { value: 'beginner', label: 'Beginner (0-2 years)' },
      { value: 'intermediate', label: 'Intermediate (2-5 years)' },
      { value: 'advanced', label: 'Advanced (5+ years)' },
      { value: 'expert', label: 'Expert (10+ years)' }
    ];
  }

  getRiskToleranceOptions() {
    return [
      { value: 'conservative', label: 'Conservative' },
      { value: 'moderate', label: 'Moderate' },
      { value: 'aggressive', label: 'Aggressive' }
    ];
  }
} 