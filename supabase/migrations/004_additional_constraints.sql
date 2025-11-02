-- Add missing constraints and configurations

-- Add check constraints for wallet balance and margin values
ALTER TABLE wallets
  ADD CONSTRAINT wallet_balance_min CHECK (balance >= 0),
  ADD CONSTRAINT margin_used_min CHECK (margin_used >= 0),
  ADD CONSTRAINT margin_free_min CHECK (margin_free >= 0);

-- Add check constraints for positions
ALTER TABLE positions
  ADD CONSTRAINT position_volume_min CHECK (volume > 0),
  ADD CONSTRAINT leverage_range CHECK (leverage >= 1 AND leverage <= 500);

-- Add check constraints for orders
ALTER TABLE orders
  ADD CONSTRAINT order_volume_min CHECK (volume > 0),
  ADD CONSTRAINT order_leverage_range CHECK (leverage >= 1 AND leverage <= 500);

-- Configure storage bucket settings
UPDATE storage.buckets
SET file_size_limit = 10485760, -- 10MB
    allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'application/pdf']
WHERE id = 'kyc-documents';

-- Add indexes for faster KYC review queries
CREATE INDEX idx_users_kyc_review ON users(kyc_status, kyc_submitted_at)
WHERE kyc_status = 'pending';

-- Add composite index for position lookups
CREATE INDEX idx_positions_user_symbol ON positions(user_id, symbol);

-- Add index for order history queries
CREATE INDEX idx_orders_user_created ON orders(user_id, created_at DESC);

COMMENT ON TABLE wallets IS 'Virtual trading accounts with balance and margin tracking';
COMMENT ON TABLE positions IS 'Currently open trading positions with real-time P&L tracking';
COMMENT ON TABLE orders IS 'Trading order history including pending, executed, and cancelled orders';
COMMENT ON TABLE transactions IS 'Complete audit trail of all balance changes with admin notes';