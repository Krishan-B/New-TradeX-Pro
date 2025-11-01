export type KYCStatus = 'pending' | 'approved' | 'rejected';
export type AccountStatus = 'active' | 'suspended' | 'closed';
export type TradingExperience = 'none' | 'beginner' | 'intermediate' | 'advanced';
export type AnnualIncome = '<25k' | '25k-50k' | '50k-100k' | '100k+';
export type NetWorth = '<50k' | '50k-250k' | '250k-1M' | '1M+';
export type EmploymentStatus = 'employed' | 'self-employed' | 'retired' | 'student' | 'unemployed';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  country: string;
  date_of_birth: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  postal_code: string;
  trading_experience: TradingExperience;
  annual_income: AnnualIncome;
  net_worth: NetWorth;
  employment_status: EmploymentStatus;
  kyc_status: KYCStatus;
  kyc_submitted_at?: string;
  kyc_reviewed_at?: string;
  kyc_reviewed_by?: string;
  kyc_rejection_reason?: string;
  account_status: AccountStatus;
  created_at: string;
  updated_at: string;
}

export interface Admin {
  id: string;
  email: string;
  full_name: string;
  role: 'admin' | 'super_admin';
  created_at: string;
}

export interface KYCDocument {
  id: string;
  user_id: string;
  document_type: 'proof_of_identity' | 'proof_of_address';
  file_name: string;
  file_path: string;
  file_size: number;
  mime_type: string;
  uploaded_at: string;
}

export interface Wallet {
  id: string;
  user_id: string;
  balance: number;
  equity: number;
  margin_used: number;
  margin_free: number;
  margin_level: number | null;
  currency: string;
  created_at: string;
  updated_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  type:
    | 'admin_credit'
    | 'admin_debit'
    | 'trade_profit'
    | 'trade_loss'
    | 'commission'
    | 'swap_fee'
    | 'stop_out';
  amount: number;
  balance_before: number;
  balance_after: number;
  reference_id?: string;
  admin_note?: string;
  created_at: string;
  created_by?: string;
}
