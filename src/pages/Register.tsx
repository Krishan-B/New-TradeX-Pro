import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  TextInput,
  PasswordInput,
  Button,
  Checkbox,
  Select,
  FileInput,
  Radio,
  Alert,
  Stepper,
} from '@mantine/core';
import { supabase } from '../services/supabase';
import {
  validateEmail,
  validatePassword,
  validateDateOfBirth,
  validateKYCFile,
} from '../utils/validation';

interface RegistrationData {
  // Step 1
  email: string;
  password: string;
  confirmPassword: string;
  agreedToTerms: boolean;

  // Step 2
  fullName: string;
  phone: string;
  dateOfBirth: string;
  country: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  postalCode: string;

  // Step 3
  tradingExperience: string;
  employmentStatus: string;
  annualIncome: string;
  netWorth: string;

  // Step 4
  proofOfIdentity: File | null;
  proofOfAddress: File | null;
}

export default function Register() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<RegistrationData>({
    email: '',
    password: '',
    confirmPassword: '',
    agreedToTerms: false,
    fullName: '',
    phone: '',
    dateOfBirth: '',
    country: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    postalCode: '',
    tradingExperience: '',
    employmentStatus: '',
    annualIncome: '',
    netWorth: '',
    proofOfIdentity: null,
    proofOfAddress: null,
  });

  const updateField = (field: keyof RegistrationData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError(null);
  };

  // Step 1: Account Creation
  const validateStep1 = (): boolean => {
    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.isValid) {
      setError(emailValidation.error!);
      return false;
    }

    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.isValid) {
      setError(passwordValidation.error!);
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }

    if (!formData.agreedToTerms) {
      setError('You must agree to the Terms of Service and Privacy Policy');
      return false;
    }

    return true;
  };

  const handleStep1Next = async () => {
    if (!validateStep1()) return;

    setIsLoading(true);
    setError(null);

    try {
      // Check if email already exists
      const { data: existingUser } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: 'dummy-check', // Will fail if user exists
      });

      if (existingUser) {
        setError('This email is already registered. Please login or use a different email.');
        setIsLoading(false);
        return;
      }
    } catch (err: any) {
      // Email doesn't exist (expected), continue
    }

    try {
      // Create Supabase auth user
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (signUpError) {
        if (signUpError.message.includes('already registered')) {
          setError('This email is already registered. Please login or use a different email.');
        } else {
          setError(signUpError.message);
        }
        setIsLoading(false);
        return;
      }

      if (!data.user) {
        setError('Account creation failed. Please try again.');
        setIsLoading(false);
        return;
      }

      // Store user ID temporarily
      sessionStorage.setItem('registration_user_id', data.user.id);

      // Move to next step
      setCurrentStep(1);
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: Personal Information
  const validateStep2 = (): boolean => {
    if (!formData.fullName || formData.fullName.length < 2) {
      setError('Full name must be at least 2 characters');
      return false;
    }

    if (!formData.phone || formData.phone.length < 10) {
      setError('Please enter a valid phone number');
      return false;
    }

    if (!formData.dateOfBirth) {
      setError('Date of birth is required');
      return false;
    }

    const ageValidation = validateDateOfBirth(formData.dateOfBirth);
    if (!ageValidation.isValid) {
      setError(ageValidation.error!);
      return false;
    }

    if (!formData.country) {
      setError('Country is required');
      return false;
    }

    if (!formData.addressLine1) {
      setError('Address is required');
      return false;
    }

    if (!formData.city) {
      setError('City is required');
      return false;
    }

    if (!formData.postalCode) {
      setError('Postal code is required');
      return false;
    }

    return true;
  };

  const handleStep2Next = () => {
    if (!validateStep2()) return;
    setCurrentStep(2);
  };

  // Step 3: Trading Experience
  const validateStep3 = (): boolean => {
    if (!formData.tradingExperience) {
      setError('Please select your trading experience level');
      return false;
    }

    if (!formData.employmentStatus) {
      setError('Please select your employment status');
      return false;
    }

    if (!formData.annualIncome) {
      setError('Please select your annual income range');
      return false;
    }

    if (!formData.netWorth) {
      setError('Please select your net worth range');
      return false;
    }

    return true;
  };

  const handleStep3Next = () => {
    if (!validateStep3()) return;
    setCurrentStep(3);
  };

  // Step 4: KYC Document Upload
  const validateStep4 = (): boolean => {
    if (!formData.proofOfIdentity) {
      setError('Proof of Identity is required');
      return false;
    }

    const poiValidation = validateKYCFile(formData.proofOfIdentity);
    if (!poiValidation.isValid) {
      setError(`Proof of Identity: ${poiValidation.error}`);
      return false;
    }

    if (!formData.proofOfAddress) {
      setError('Proof of Address is required');
      return false;
    }

    const poaValidation = validateKYCFile(formData.proofOfAddress);
    if (!poaValidation.isValid) {
      setError(`Proof of Address: ${poaValidation.error}`);
      return false;
    }

    return true;
  };

  const handleFinalSubmit = async () => {
    if (!validateStep4()) return;

    setIsLoading(true);
    setError(null);

    try {
      const userId = sessionStorage.getItem('registration_user_id');
      if (!userId) {
        setError('Session expired. Please start registration again.');
        setIsLoading(false);
        return;
      }

      // Upload POI to Supabase Storage
      const poiFileName = `${userId}_poi_${Date.now()}_${formData.proofOfIdentity!.name}`;
      const { error: poiUploadError } = await supabase.storage
        .from('kyc-documents')
        .upload(`${userId}/proof_of_identity/${poiFileName}`, formData.proofOfIdentity!);

      if (poiUploadError) {
        setError('Failed to upload Proof of Identity. Please try again.');
        setIsLoading(false);
        return;
      }

      // Upload POA to Supabase Storage
      const poaFileName = `${userId}_poa_${Date.now()}_${formData.proofOfAddress!.name}`;
      const { error: poaUploadError } = await supabase.storage
        .from('kyc-documents')
        .upload(`${userId}/proof_of_address/${poaFileName}`, formData.proofOfAddress!);

      if (poaUploadError) {
        setError('Failed to upload Proof of Address. Please try again.');
        setIsLoading(false);
        return;
      }

      // Create KYC documents records
      const { error: poiRecordError } = await supabase.from('kyc_documents').insert({
        user_id: userId,
        document_type: 'proof_of_identity',
        file_name: formData.proofOfIdentity!.name,
        file_path: `${userId}/proof_of_identity/${poiFileName}`,
        file_size: formData.proofOfIdentity!.size,
        mime_type: formData.proofOfIdentity!.type,
      });

      if (poiRecordError) {
        setError('Failed to save document record. Please contact support.');
        setIsLoading(false);
        return;
      }

      const { error: poaRecordError } = await supabase.from('kyc_documents').insert({
        user_id: userId,
        document_type: 'proof_of_address',
        file_name: formData.proofOfAddress!.name,
        file_path: `${userId}/proof_of_address/${poaFileName}`,
        file_size: formData.proofOfAddress!.size,
        mime_type: formData.proofOfAddress!.type,
      });

      if (poaRecordError) {
        setError('Failed to save document record. Please contact support.');
        setIsLoading(false);
        return;
      }

      // Insert user profile
      const { error: profileError } = await supabase.from('users').insert({
        id: userId,
        email: formData.email,
        full_name: formData.fullName,
        phone: formData.phone,
        country: formData.country,
        date_of_birth: formData.dateOfBirth,
        address_line1: formData.addressLine1,
        address_line2: formData.addressLine2,
        city: formData.city,
        postal_code: formData.postalCode,
        trading_experience: formData.tradingExperience,
        annual_income: formData.annualIncome,
        net_worth: formData.netWorth,
        employment_status: formData.employmentStatus,
        kyc_status: 'pending',
        kyc_submitted_at: new Date().toISOString(),
        account_status: 'active',
      });

      if (profileError) {
        setError('Failed to save profile. Please contact support.');
        setIsLoading(false);
        return;
      }

      // Create wallet with zero balance
      const { error: walletError } = await supabase.from('wallets').insert({
        user_id: userId,
        balance: 0,
        equity: 0,
        margin_used: 0,
        margin_free: 0,
        margin_level: null,
        currency: 'USD',
      });

      if (walletError) {
        setError('Failed to create wallet. Please contact support.');
        setIsLoading(false);
        return;
      }

      // Clear session storage
      sessionStorage.removeItem('registration_user_id');

      // Redirect to success page
      navigate('/kyc-submitted');
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(0, prev - 1));
    setError(null);
  };

  const countries = [
    'United States',
    'United Kingdom',
    'Canada',
    'Australia',
    'Germany',
    'France',
    'Italy',
    'Spain',
    'Netherlands',
    'Belgium',
    'Switzerland',
    'Japan',
    'South Korea',
    'Singapore',
    'Hong Kong',
    'United Arab Emirates',
    'India',
    'Brazil',
    'Mexico',
    'Argentina',
    'Other',
  ];

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex items-center justify-center p-4">
      <div className="bg-bg-secondary p-8 rounded-lg border border-border-color w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-brand mb-2">TradeX Pro</h1>
          <p className="text-text-secondary">Create your trading account</p>
        </div>

        {/* Progress Stepper */}
        <Stepper
          active={currentStep}
          className="mb-8"
          styles={{
            step: {
              color: '#666666',
            },
            stepIcon: {
              backgroundColor: '#1a1a1a',
              borderColor: '#333333',
              color: '#666666',
            },
            separator: {
              backgroundColor: '#333333',
            },
          }}
        >
          <Stepper.Step label="Account" description="Create account" />
          <Stepper.Step label="Personal" description="Your information" />
          <Stepper.Step label="Experience" description="Trading background" />
          <Stepper.Step label="KYC" description="Verify identity" />
        </Stepper>

        {/* Error Alert */}
        {error && (
          <Alert color="red" className="mb-6" onClose={() => setError(null)} withCloseButton>
            {error}
          </Alert>
        )}

        {/* Step 1: Account Creation */}
        {currentStep === 0 && (
          <div>
            <h2 className="text-xl font-bold mb-6">Step 1: Account Creation</h2>

            <TextInput
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="trader@example.com"
              required
              className="mb-4"
              styles={{
                input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                label: { color: '#999999', marginBottom: '0.5rem' },
              }}
            />

            <PasswordInput
              label="Password"
              value={formData.password}
              onChange={(e) => updateField('password', e.target.value)}
              placeholder="Min 8 chars, include number and special char"
              required
              className="mb-4"
              styles={{
                input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                label: { color: '#999999', marginBottom: '0.5rem' },
              }}
            />

            <PasswordInput
              label="Confirm Password"
              value={formData.confirmPassword}
              onChange={(e) => updateField('confirmPassword', e.target.value)}
              placeholder="Re-enter your password"
              required
              className="mb-6"
              styles={{
                input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                label: { color: '#999999', marginBottom: '0.5rem' },
              }}
            />

            <Checkbox
              checked={formData.agreedToTerms}
              onChange={(e) => updateField('agreedToTerms', e.target.checked)}
              label={
                <span className="text-text-secondary text-sm">
                  I agree to the{' '}
                  <a href="/terms" className="text-brand hover:underline">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="/privacy" className="text-brand hover:underline">
                    Privacy Policy
                  </a>
                </span>
              }
              className="mb-6"
              styles={{
                input: { backgroundColor: '#1a1a1a', borderColor: '#333333' },
              }}
            />

            <Button
              onClick={handleStep1Next}
              fullWidth
              loading={isLoading}
              disabled={isLoading}
              className="bg-brand hover:bg-brand/80 h-12 text-base font-bold"
            >
              Next
            </Button>

            <div className="text-center text-sm mt-4">
              <span className="text-text-secondary">Already have an account? </span>
              <Link to="/login" className="text-brand hover:underline font-bold">
                Sign In
              </Link>
            </div>
          </div>
        )}

        {/* Step 2: Personal Information */}
        {currentStep === 1 && (
          <div>
            <h2 className="text-xl font-bold mb-6">Step 2: Personal Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <TextInput
                label="Full Name"
                value={formData.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                placeholder="John Doe"
                required
                styles={{
                  input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                  label: { color: '#999999', marginBottom: '0.5rem' },
                }}
              />

              <TextInput
                label="Phone Number"
                type="tel"
                value={formData.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="+1 234 567 8900"
                required
                styles={{
                  input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                  label: { color: '#999999', marginBottom: '0.5rem' },
                }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <TextInput
                label="Date of Birth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => updateField('dateOfBirth', e.target.value)}
                required
                styles={{
                  input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                  label: { color: '#999999', marginBottom: '0.5rem' },
                }}
              />

              <Select
                label="Country"
                value={formData.country}
                onChange={(value) => updateField('country', value)}
                data={countries}
                placeholder="Select country"
                required
                searchable
                styles={{
                  input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                  label: { color: '#999999', marginBottom: '0.5rem' },
                }}
              />
            </div>

            <TextInput
              label="Address Line 1"
              value={formData.addressLine1}
              onChange={(e) => updateField('addressLine1', e.target.value)}
              placeholder="123 Main Street"
              required
              className="mb-4"
              styles={{
                input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                label: { color: '#999999', marginBottom: '0.5rem' },
              }}
            />

            <TextInput
              label="Address Line 2 (Optional)"
              value={formData.addressLine2}
              onChange={(e) => updateField('addressLine2', e.target.value)}
              placeholder="Apartment, suite, etc."
              className="mb-4"
              styles={{
                input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                label: { color: '#999999', marginBottom: '0.5rem' },
              }}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <TextInput
                label="City"
                value={formData.city}
                onChange={(e) => updateField('city', e.target.value)}
                placeholder="New York"
                required
                styles={{
                  input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                  label: { color: '#999999', marginBottom: '0.5rem' },
                }}
              />

              <TextInput
                label="Postal Code"
                value={formData.postalCode}
                onChange={(e) => updateField('postalCode', e.target.value)}
                placeholder="10001"
                required
                styles={{
                  input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                  label: { color: '#999999', marginBottom: '0.5rem' },
                }}
              />
            </div>

            <div className="flex gap-4">
              <Button
                onClick={handleBack}
                variant="outline"
                className="flex-1 h-12 text-base border-border-color hover:bg-bg-tertiary"
              >
                Back
              </Button>
              <Button
                onClick={handleStep2Next}
                className="flex-1 bg-brand hover:bg-brand/80 h-12 text-base font-bold"
              >
                Next
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Trading Experience & Financial Info */}
        {currentStep === 2 && (
          <div>
            <h2 className="text-xl font-bold mb-6">
              Step 3: Trading Experience & Financial Information
            </h2>

            <div className="mb-6">
              <label className="block text-sm font-medium text-text-secondary mb-3">
                Trading Experience Level *
              </label>
              <Radio.Group
                value={formData.tradingExperience}
                onChange={(value) => updateField('tradingExperience', value)}
              >
                <div className="space-y-2">
                  <Radio
                    value="none"
                    label="None - I'm completely new to trading"
                    styles={{ label: { color: '#e0e0e0' } }}
                  />
                  <Radio
                    value="beginner"
                    label="Beginner - Less than 1 year of experience"
                    styles={{ label: { color: '#e0e0e0' } }}
                  />
                  <Radio
                    value="intermediate"
                    label="Intermediate - 1-3 years of experience"
                    styles={{ label: { color: '#e0e0e0' } }}
                  />
                  <Radio
                    value="advanced"
                    label="Advanced - 3+ years of experience"
                    styles={{ label: { color: '#e0e0e0' } }}
                  />
                </div>
              </Radio.Group>
            </div>

            <Select
              label="Employment Status"
              value={formData.employmentStatus}
              onChange={(value) => updateField('employmentStatus', value)}
              data={['employed', 'self-employed', 'retired', 'student', 'unemployed']}
              placeholder="Select employment status"
              required
              className="mb-4"
              styles={{
                input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                label: { color: '#999999', marginBottom: '0.5rem' },
              }}
            />

            <Select
              label="Annual Income"
              value={formData.annualIncome}
              onChange={(value) => updateField('annualIncome', value)}
              data={['<25k', '25k-50k', '50k-100k', '100k+']}
              placeholder="Select annual income range"
              required
              className="mb-4"
              styles={{
                input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                label: { color: '#999999', marginBottom: '0.5rem' },
              }}
            />

            <Select
              label="Net Worth"
              value={formData.netWorth}
              onChange={(value) => updateField('netWorth', value)}
              data={['<50k', '50k-250k', '250k-1M', '1M+']}
              placeholder="Select net worth range"
              required
              className="mb-6"
              styles={{
                input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                label: { color: '#999999', marginBottom: '0.5rem' },
              }}
            />

            <div className="flex gap-4">
              <Button
                onClick={handleBack}
                variant="outline"
                className="flex-1 h-12 text-base border-border-color hover:bg-bg-tertiary"
              >
                Back
              </Button>
              <Button
                onClick={handleStep3Next}
                className="flex-1 bg-brand hover:bg-brand/80 h-12 text-base font-bold"
              >
                Next
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: KYC Document Upload */}
        {currentStep === 3 && (
          <div>
            <h2 className="text-xl font-bold mb-6">Step 4: KYC Document Upload</h2>

            <div className="mb-6 p-4 bg-bg-tertiary rounded border border-border-color">
              <h3 className="font-bold mb-2">Required Documents:</h3>
              <div className="text-sm text-text-secondary space-y-2">
                <div>
                  <strong className="text-text-primary">1. Proof of Identity (POI)</strong>
                  <ul className="list-disc list-inside ml-4 mt-1">
                    <li>Valid Passport, Driver's License, or National ID Card</li>
                    <li>Must show full name, photo, and expiration date</li>
                    <li>Must not be expired</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-text-primary">2. Proof of Address (POA)</strong>
                  <ul className="list-disc list-inside ml-4 mt-1">
                    <li>Utility bill, bank statement, or government letter</li>
                    <li>Issued within last 3 months</li>
                    <li>Must show your name and address matching registration</li>
                  </ul>
                </div>
                <div className="mt-2 pt-2 border-t border-border-color">
                  <strong>Accepted formats:</strong> JPG, PNG, PDF (Max 10 MB each)
                </div>
              </div>
            </div>

            <FileInput
              label="Proof of Identity"
              placeholder="Click to upload or drag and drop"
              value={formData.proofOfIdentity}
              onChange={(file) => updateField('proofOfIdentity', file)}
              accept="image/jpeg,image/png,application/pdf"
              required
              className="mb-4"
              styles={{
                input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                label: { color: '#999999', marginBottom: '0.5rem' },
              }}
            />

            {formData.proofOfIdentity && (
              <div className="mb-4 p-3 bg-bg-tertiary rounded text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-text-primary">{formData.proofOfIdentity.name}</span>
                  <span className="text-text-secondary">
                    {(formData.proofOfIdentity.size / 1024 / 1024).toFixed(2)} MB
                  </span>
                </div>
              </div>
            )}

            <FileInput
              label="Proof of Address"
              placeholder="Click to upload or drag and drop"
              value={formData.proofOfAddress}
              onChange={(file) => updateField('proofOfAddress', file)}
              accept="image/jpeg,image/png,application/pdf"
              required
              className="mb-6"
              styles={{
                input: { backgroundColor: '#1a1a1a', borderColor: '#333333', color: '#e0e0e0' },
                label: { color: '#999999', marginBottom: '0.5rem' },
              }}
            />

            {formData.proofOfAddress && (
              <div className="mb-6 p-3 bg-bg-tertiary rounded text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-text-primary">{formData.proofOfAddress.name}</span>
                  <span className="text-text-secondary">
                    {(formData.proofOfAddress.size / 1024 / 1024).toFixed(2)} MB
                  </span>
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <Button
                onClick={handleBack}
                variant="outline"
                disabled={isLoading}
                className="flex-1 h-12 text-base border-border-color hover:bg-bg-tertiary"
              >
                Back
              </Button>
              <Button
                onClick={handleFinalSubmit}
                loading={isLoading}
                disabled={isLoading}
                className="flex-1 bg-success hover:bg-success/80 h-12 text-base font-bold"
              >
                Submit Application
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
