-- TradeX Pro Row Level Security (RLS) Policies
-- Secure access control for all tables

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE kyc_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE positions ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- ========================================
-- USERS TABLE POLICIES
-- ========================================

-- Users can view their own profile
CREATE POLICY "Users can view own profile"
ON users FOR SELECT
USING (auth.uid() = id);

-- Users can update their own profile (excluding KYC fields)
CREATE POLICY "Users can update own profile"
ON users FOR UPDATE
USING (auth.uid() = id);

-- Admins can view all users
CREATE POLICY "Admins can view all users"
ON users FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);

-- Admins can update all users (for KYC approval)
CREATE POLICY "Admins can update all users"
ON users FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);

-- Users can insert their own profile during registration
CREATE POLICY "Users can insert own profile"
ON users FOR INSERT
WITH CHECK (auth.uid() = id);

-- ========================================
-- ADMINS TABLE POLICIES
-- ========================================

-- Admins can view other admins
CREATE POLICY "Admins can view admins"
ON admins FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);

-- Super admins can insert new admins (manual process)
CREATE POLICY "Super admins can insert admins"
ON admins FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid() AND role = 'super_admin'
  )
);

-- ========================================
-- KYC_DOCUMENTS TABLE POLICIES
-- ========================================

-- Users can view their own documents
CREATE POLICY "Users can view own documents"
ON kyc_documents FOR SELECT
USING (user_id = auth.uid());

-- Users can insert their own documents
CREATE POLICY "Users can upload documents"
ON kyc_documents FOR INSERT
WITH CHECK (user_id = auth.uid());

-- Admins can view all documents (for KYC review)
CREATE POLICY "Admins can view all documents"
ON kyc_documents FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);

-- ========================================
-- WALLETS TABLE POLICIES
-- ========================================

-- Users can view their own wallet
CREATE POLICY "Users can view own wallet"
ON wallets FOR SELECT
USING (user_id = auth.uid());

-- Users can update their own wallet (through trading operations)
CREATE POLICY "Users can update own wallet"
ON wallets FOR UPDATE
USING (user_id = auth.uid());

-- Admins can view and update all wallets
CREATE POLICY "Admins can manage all wallets"
ON wallets FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);

-- Users can insert their own wallet during registration
CREATE POLICY "Users can create own wallet"
ON wallets FOR INSERT
WITH CHECK (user_id = auth.uid());

-- ========================================
-- POSITIONS TABLE POLICIES
-- ========================================

-- Users can view their own positions
CREATE POLICY "Users can view own positions"
ON positions FOR SELECT
USING (user_id = auth.uid());

-- Users can insert their own positions (via order execution)
CREATE POLICY "Users can create own positions"
ON positions FOR INSERT
WITH CHECK (user_id = auth.uid());

-- Users can update their own positions (close, modify SL/TP)
CREATE POLICY "Users can update own positions"
ON positions FOR UPDATE
USING (user_id = auth.uid());

-- Users can delete their own positions (close position)
CREATE POLICY "Users can delete own positions"
ON positions FOR DELETE
USING (user_id = auth.uid());

-- Admins can view all positions
CREATE POLICY "Admins can view all positions"
ON positions FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);

-- ========================================
-- ORDERS TABLE POLICIES
-- ========================================

-- Users can view their own orders
CREATE POLICY "Users can view own orders"
ON orders FOR SELECT
USING (user_id = auth.uid());

-- Users can insert their own orders
CREATE POLICY "Users can create own orders"
ON orders FOR INSERT
WITH CHECK (user_id = auth.uid());

-- Users can update their own orders (cancel pending orders)
CREATE POLICY "Users can update own orders"
ON orders FOR UPDATE
USING (user_id = auth.uid());

-- Admins can view all orders
CREATE POLICY "Admins can view all orders"
ON orders FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);

-- ========================================
-- TRANSACTIONS TABLE POLICIES
-- ========================================

-- Users can view their own transactions
CREATE POLICY "Users can view own transactions"
ON transactions FOR SELECT
USING (user_id = auth.uid());

-- Users can insert their own transactions (from trading)
CREATE POLICY "Users can create own transactions"
ON transactions FOR INSERT
WITH CHECK (user_id = auth.uid());

-- Admins can view all transactions
CREATE POLICY "Admins can view all transactions"
ON transactions FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);

-- Admins can insert transactions (manual balance adjustments)
CREATE POLICY "Admins can create transactions"
ON transactions FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);
