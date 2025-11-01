import {
  PASSWORD_MIN_LENGTH,
  MIN_AGE_REQUIREMENT,
  PHONE_VALIDATION_REGEX,
  KYC_MAX_FILE_SIZE,
  KYC_ALLOWED_MIME_TYPES,
} from '../config/constants';

/**
 * Validate email format
 */
export function validateEmail(email: string): {
  isValid: boolean;
  error?: string;
} {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    return { isValid: false, error: 'Email is required' };
  }

  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Invalid email format' };
  }

  return { isValid: true };
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): {
  isValid: boolean;
  error?: string;
  strength: 'weak' | 'medium' | 'strong';
} {
  if (!password) {
    return { isValid: false, error: 'Password is required', strength: 'weak' };
  }

  if (password.length < PASSWORD_MIN_LENGTH) {
    return {
      isValid: false,
      error: `Password must be at least ${PASSWORD_MIN_LENGTH} characters`,
      strength: 'weak',
    };
  }

  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);

  if (!hasNumber || !hasSpecialChar) {
    return {
      isValid: false,
      error: 'Password must include at least one number and one special character',
      strength: 'weak',
    };
  }

  // Determine strength
  let strength: 'weak' | 'medium' | 'strong' = 'medium';
  if (hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar && password.length >= 12) {
    strength = 'strong';
  } else if (password.length < 10) {
    strength = 'weak';
  }

  return { isValid: true, strength };
}

/**
 * Validate password confirmation matches
 */
export function validatePasswordMatch(
  password: string,
  confirmPassword: string
): { isValid: boolean; error?: string } {
  if (!confirmPassword) {
    return { isValid: false, error: 'Please confirm your password' };
  }

  if (password !== confirmPassword) {
    return { isValid: false, error: 'Passwords do not match' };
  }

  return { isValid: true };
}

/**
 * Validate phone number
 */
export function validatePhone(phone: string): {
  isValid: boolean;
  error?: string;
} {
  if (!phone) {
    return { isValid: false, error: 'Phone number is required' };
  }

  if (!PHONE_VALIDATION_REGEX.test(phone)) {
    return {
      isValid: false,
      error: 'Invalid phone number format (use international format)',
    };
  }

  return { isValid: true };
}

/**
 * Validate date of birth and age requirement
 */
export function validateDateOfBirth(dateOfBirth: string): {
  isValid: boolean;
  error?: string;
  age?: number;
} {
  if (!dateOfBirth) {
    return { isValid: false, error: 'Date of birth is required' };
  }

  const birthDate = new Date(dateOfBirth);
  const today = new Date();

  if (isNaN(birthDate.getTime())) {
    return { isValid: false, error: 'Invalid date format' };
  }

  // Calculate age
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  if (age < MIN_AGE_REQUIREMENT) {
    return {
      isValid: false,
      error: `You must be at least ${MIN_AGE_REQUIREMENT} years old to register`,
      age,
    };
  }

  return { isValid: true, age };
}

/**
 * Validate required field
 */
export function validateRequired(
  value: string | number | undefined | null,
  fieldName: string
): { isValid: boolean; error?: string } {
  if (value === undefined || value === null || value === '') {
    return { isValid: false, error: `${fieldName} is required` };
  }

  return { isValid: true };
}

/**
 * Validate minimum length
 */
export function validateMinLength(
  value: string,
  minLength: number,
  fieldName: string
): { isValid: boolean; error?: string } {
  if (value.length < minLength) {
    return {
      isValid: false,
      error: `${fieldName} must be at least ${minLength} characters`,
    };
  }

  return { isValid: true };
}

/**
 * Validate maximum length
 */
export function validateMaxLength(
  value: string,
  maxLength: number,
  fieldName: string
): { isValid: boolean; error?: string } {
  if (value.length > maxLength) {
    return {
      isValid: false,
      error: `${fieldName} must not exceed ${maxLength} characters`,
    };
  }

  return { isValid: true };
}

/**
 * Validate KYC file upload
 */
export function validateKYCFile(file: File): {
  isValid: boolean;
  error?: string;
} {
  // Check file size
  if (file.size > KYC_MAX_FILE_SIZE) {
    return {
      isValid: false,
      error: `File size must not exceed ${KYC_MAX_FILE_SIZE / 1024 / 1024} MB`,
    };
  }

  // Check MIME type
  if (!KYC_ALLOWED_MIME_TYPES.includes(file.type)) {
    return {
      isValid: false,
      error: 'Only JPEG, PNG, and PDF files are allowed',
    };
  }

  return { isValid: true };
}

/**
 * Validate trading volume
 */
export function validateVolume(
  volume: number,
  minVolume: number,
  maxVolume: number
): { isValid: boolean; error?: string } {
  if (volume < minVolume) {
    return {
      isValid: false,
      error: `Minimum volume is ${minVolume} lots`,
    };
  }

  if (volume > maxVolume) {
    return {
      isValid: false,
      error: `Maximum volume is ${maxVolume} lots`,
    };
  }

  return { isValid: true };
}

/**
 * Validate price input (must be positive)
 */
export function validatePrice(price: number): {
  isValid: boolean;
  error?: string;
} {
  if (price <= 0) {
    return { isValid: false, error: 'Price must be greater than 0' };
  }

  return { isValid: true };
}

/**
 * Validate stop loss and take profit levels
 */
export function validateSLTP(
  side: 'buy' | 'sell',
  entryPrice: number,
  stopLoss: number | undefined,
  takeProfit: number | undefined
): { isValid: boolean; error?: string } {
  if (stopLoss !== undefined) {
    if (side === 'buy' && stopLoss >= entryPrice) {
      return {
        isValid: false,
        error: 'Stop loss must be below entry price for buy orders',
      };
    }

    if (side === 'sell' && stopLoss <= entryPrice) {
      return {
        isValid: false,
        error: 'Stop loss must be above entry price for sell orders',
      };
    }
  }

  if (takeProfit !== undefined) {
    if (side === 'buy' && takeProfit <= entryPrice) {
      return {
        isValid: false,
        error: 'Take profit must be above entry price for buy orders',
      };
    }

    if (side === 'sell' && takeProfit >= entryPrice) {
      return {
        isValid: false,
        error: 'Take profit must be below entry price for sell orders',
      };
    }
  }

  return { isValid: true };
}

/**
 * Validate amount (for admin balance adjustments)
 */
export function validateAmount(
  amount: number,
  min: number = 0.01,
  max: number = 1000000
): { isValid: boolean; error?: string } {
  if (amount < min) {
    return { isValid: false, error: `Amount must be at least $${min}` };
  }

  if (amount > max) {
    return { isValid: false, error: `Amount must not exceed $${max}` };
  }

  return { isValid: true };
}

/**
 * Validate debit amount against current balance
 */
export function validateDebitAmount(
  amount: number,
  currentBalance: number
): { isValid: boolean; error?: string } {
  if (amount > currentBalance) {
    return {
      isValid: false,
      error: 'Debit amount cannot exceed current balance',
    };
  }

  return { isValid: true };
}
