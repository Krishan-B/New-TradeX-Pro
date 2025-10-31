-- TradeX Pro Database Schema
-- Initial migration: Create all tables

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table: users
-- Store regular trader accounts with onboarding data
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  phone TEXT,
  country TEXT,
  date_of_birth DATE,
  address_line1 TEXT,
  address_line2 TEXT,
  city TEXT,
  postal_code TEXT,
  trading_experience TEXT CHECK (trading_experience IN ('none', 'beginner', 'intermediate', 'advanced')),
  annual_income TEXT CHECK (annual_income IN ('<25k', '25k-50k', '50k-100k', '100k+')),
  net_worth TEXT CHECK (net_worth IN ('<50k', '50k-250k', '250k-1M', '1M+')),
  employment_status TEXT CHECK (employment_status IN ('employed', 'self-employed', 'retired', 'student', 'unemployed')),
  kyc_status TEXT DEFAULT 'pending' CHECK (kyc_status IN ('pending', 'approved', 'rejected')),
  kyc_submitted_at TIMESTAMP WITH TIME ZONE,
  kyc_reviewed_at TIMESTAMP WITH TIME ZONE,
  kyc_reviewed_by UUID REFERENCES auth.users(id),
  kyc_rejection_reason TEXT,
  account_status TEXT DEFAULT 'active' CHECK (account_status IN ('active', 'suspended', 'closed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: admins
-- Separate admin accounts for KYC review and balance management
CREATE TABLE admins (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT DEFAULT 'admin' CHECK (role IN ('admin', 'super_admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: kyc_documents
-- Store uploaded KYC files (POI + POA)
CREATE TABLE kyc_documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  document_type TEXT NOT NULL CHECK (document_type IN ('proof_of_identity', 'proof_of_address')),
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  mime_type TEXT NOT NULL,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: wallets
-- Virtual balance tracking per user
CREATE TABLE wallets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  balance NUMERIC(15, 2) DEFAULT 0.00 NOT NULL,
  equity NUMERIC(15, 2) DEFAULT 0.00 NOT NULL,
  margin_used NUMERIC(15, 2) DEFAULT 0.00 NOT NULL,
  margin_free NUMERIC(15, 2) DEFAULT 0.00 NOT NULL,
  margin_level NUMERIC(10, 2),
  currency TEXT DEFAULT 'USD' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: positions
-- Track open trading positions with real-time P&L
CREATE TABLE positions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  symbol TEXT NOT NULL,
  asset_class TEXT NOT NULL CHECK (asset_class IN ('forex', 'stocks', 'indices', 'commodities', 'crypto')),
  side TEXT NOT NULL CHECK (side IN ('buy', 'sell')),
  volume NUMERIC(10, 2) NOT NULL,
  entry_price NUMERIC(15, 5) NOT NULL,
  current_price NUMERIC(15, 5) NOT NULL,
  stop_loss NUMERIC(15, 5),
  take_profit NUMERIC(15, 5),
  leverage INTEGER NOT NULL,
  margin_required NUMERIC(15, 2) NOT NULL,
  profit_loss NUMERIC(15, 2) DEFAULT 0.00 NOT NULL,
  swap_fee NUMERIC(15, 2) DEFAULT 0.00 NOT NULL,
  commission NUMERIC(15, 2) DEFAULT 0.00 NOT NULL,
  opened_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: orders
-- Store all order history (executed, pending, cancelled)
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  symbol TEXT NOT NULL,
  asset_class TEXT NOT NULL CHECK (asset_class IN ('forex', 'stocks', 'indices', 'commodities', 'crypto')),
  order_type TEXT NOT NULL CHECK (order_type IN ('market', 'limit', 'stop', 'stop_limit')),
  side TEXT NOT NULL CHECK (side IN ('buy', 'sell')),
  volume NUMERIC(10, 2) NOT NULL,
  requested_price NUMERIC(15, 5),
  executed_price NUMERIC(15, 5),
  stop_loss NUMERIC(15, 5),
  take_profit NUMERIC(15, 5),
  leverage INTEGER NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'executed', 'cancelled', 'rejected')),
  rejection_reason TEXT,
  position_id UUID REFERENCES positions(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  executed_at TIMESTAMP WITH TIME ZONE
);

-- Table: transactions
-- Audit trail of all balance changes
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('admin_credit', 'admin_debit', 'trade_profit', 'trade_loss', 'commission', 'swap_fee', 'stop_out')),
  amount NUMERIC(15, 2) NOT NULL,
  balance_before NUMERIC(15, 2) NOT NULL,
  balance_after NUMERIC(15, 2) NOT NULL,
  reference_id UUID,
  admin_note TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES admins(id)
);

-- Create indexes for frequently queried columns
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_kyc_status ON users(kyc_status);
CREATE INDEX idx_kyc_documents_user_id ON kyc_documents(user_id);
CREATE INDEX idx_wallets_user_id ON wallets(user_id);
CREATE INDEX idx_positions_user_id ON positions(user_id);
CREATE INDEX idx_positions_symbol ON positions(symbol);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_type ON transactions(type);
CREATE INDEX idx_transactions_created_at ON transactions(created_at DESC);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_wallets_updated_at
  BEFORE UPDATE ON wallets
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_positions_updated_at
  BEFORE UPDATE ON positions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Comments
COMMENT ON TABLE users IS 'Regular trader accounts with onboarding and KYC data';
COMMENT ON TABLE admins IS 'Admin accounts for KYC review and balance management';
COMMENT ON TABLE kyc_documents IS 'KYC document uploads (POI and POA)';
COMMENT ON TABLE wallets IS 'Virtual balance tracking per user';
COMMENT ON TABLE positions IS 'Open trading positions with real-time P&L';
COMMENT ON TABLE orders IS 'Complete order history (executed, pending, cancelled, rejected)';
COMMENT ON TABLE transactions IS 'Audit trail of all balance changes';
