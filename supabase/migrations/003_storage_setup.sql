-- TradeX Pro Storage Bucket Configuration
-- Set up KYC documents storage with RLS policies

-- Create storage bucket for KYC documents (private)
INSERT INTO storage.buckets (id, name, public)
VALUES ('kyc-documents', 'kyc-documents', false);

-- ========================================
-- STORAGE RLS POLICIES
-- ========================================

-- Users can upload to their own folder
CREATE POLICY "Users can upload own KYC"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'kyc-documents'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- Users can view their own files
CREATE POLICY "Users can view own KYC"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'kyc-documents'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- Users can update their own files (re-upload)
CREATE POLICY "Users can update own KYC"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'kyc-documents'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- Users can delete their own files
CREATE POLICY "Users can delete own KYC"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'kyc-documents'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- Admins can view all KYC files
CREATE POLICY "Admins can view all KYC"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'kyc-documents'
  AND EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);

-- Admins can download all KYC files
CREATE POLICY "Admins can download all KYC"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'kyc-documents'
  AND EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);
