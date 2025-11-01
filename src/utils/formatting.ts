import { format } from 'date-fns';
import { CURRENCY_DECIMALS, DEFAULT_CURRENCY } from '../config/constants';

/**
 * Format number as currency (e.g., $50,000.00)
 */
export function formatCurrency(amount: number, currency: string = DEFAULT_CURRENCY): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: CURRENCY_DECIMALS,
    maximumFractionDigits: CURRENCY_DECIMALS,
  }).format(amount);
}

/**
 * Format number with specified decimal places
 */
export function formatNumber(value: number, decimals: number = 2): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/**
 * Format price based on symbol's tick size
 * Forex might need 5 decimals, stocks 2, etc.
 */
export function formatPrice(price: number, decimals: number = 5): string {
  return price.toFixed(decimals);
}

/**
 * Format percentage (e.g., +15.23%)
 */
export function formatPercent(value: number, decimals: number = 2): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}%`;
}

/**
 * Format volume in lots
 */
export function formatVolume(volume: number): string {
  return `${volume.toFixed(2)} lots`;
}

/**
 * Format date and time
 */
export function formatDateTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'MMM dd, yyyy HH:mm:ss');
}

/**
 * Format date only
 */
export function formatDate(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'MMM dd, yyyy');
}

/**
 * Format time only
 */
export function formatTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'HH:mm:ss');
}

/**
 * Format relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return `${diffInSeconds} seconds ago`;
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  } else {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  }
}

/**
 * Format file size (bytes to human readable)
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

/**
 * Format leverage (e.g., 1:500)
 */
export function formatLeverage(leverage: number): string {
  return `1:${leverage}`;
}

/**
 * Format P&L with color indication
 * Returns object with formatted string and color class
 */
export function formatPnLWithColor(pnl: number): {
  formatted: string;
  color: 'success' | 'danger' | 'neutral';
  sign: string;
} {
  if (pnl > 0) {
    return {
      formatted: formatCurrency(pnl),
      color: 'success',
      sign: '+',
    };
  } else if (pnl < 0) {
    return {
      formatted: formatCurrency(Math.abs(pnl)),
      color: 'danger',
      sign: '-',
    };
  } else {
    return {
      formatted: formatCurrency(0),
      color: 'neutral',
      sign: '',
    };
  }
}

/**
 * Format margin level with color indication
 */
export function formatMarginLevelWithColor(marginLevel: number | null): {
  formatted: string;
  color: 'success' | 'warning' | 'danger';
} {
  if (marginLevel === null) {
    return {
      formatted: '—',
      color: 'success',
    };
  }

  let color: 'success' | 'warning' | 'danger' = 'success';
  if (marginLevel <= 50) {
    color = 'danger';
  } else if (marginLevel <= 100) {
    color = 'warning';
  }

  return {
    formatted: `${marginLevel.toFixed(2)}%`,
    color,
  };
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
}

/**
 * Format KYC status for display
 */
export function formatKYCStatus(status: string): {
  label: string;
  color: 'success' | 'warning' | 'danger';
} {
  switch (status) {
    case 'approved':
      return { label: 'KYC Approved', color: 'success' };
    case 'pending':
      return { label: 'KYC Pending', color: 'warning' };
    case 'rejected':
      return { label: 'KYC Rejected', color: 'danger' };
    default:
      return { label: 'Unknown', color: 'danger' };
  }
}

/**
 * Format account status for display
 */
export function formatAccountStatus(status: string): {
  label: string;
  color: 'success' | 'neutral' | 'danger';
} {
  switch (status) {
    case 'active':
      return { label: 'Active', color: 'success' };
    case 'suspended':
      return { label: 'Suspended', color: 'neutral' };
    case 'closed':
      return { label: 'Closed', color: 'danger' };
    default:
      return { label: 'Unknown', color: 'danger' };
  }
}

/**
 * Format order status for display
 */
export function formatOrderStatus(status: string): {
  label: string;
  color: 'info' | 'success' | 'neutral' | 'danger';
} {
  switch (status) {
    case 'pending':
      return { label: 'Pending', color: 'info' };
    case 'executed':
      return { label: 'Executed', color: 'success' };
    case 'cancelled':
      return { label: 'Cancelled', color: 'neutral' };
    case 'rejected':
      return { label: 'Rejected', color: 'danger' };
    default:
      return { label: 'Unknown', color: 'neutral' };
  }
}

/**
 * Format phone number for display
 */
export function formatPhoneNumber(phone: string): string {
  // Simple formatting - can be enhanced with a library like libphonenumber-js
  return phone.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
}

/**
 * Parse number from formatted currency string
 */
export function parseCurrency(currencyString: string): number {
  return parseFloat(currencyString.replace(/[^0-9.-]+/g, ''));
}
