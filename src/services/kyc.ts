import { supabase } from './supabase';
import { KYCDocument, UserProfile } from '../types/user';
import { KYCApprovalRequest, KYCRejectionRequest } from '../types/admin';

/**
 * Fetch all KYC documents for a specific user
 */
export async function fetchUserKYCDocuments(userId: string): Promise<{
  documents: KYCDocument[];
  error: string | null;
}> {
  try {
    const { data, error } = await supabase
      .from('kyc_documents')
      .select('*')
      .eq('user_id', userId)
      .order('uploaded_at', { ascending: false });

    if (error) {
      return { documents: [], error: error.message };
    }

    return { documents: data as KYCDocument[], error: null };
  } catch (err: any) {
    return { documents: [], error: err.message || 'Failed to fetch KYC documents' };
  }
}

/**
 * Get signed URL for viewing a KYC document
 */
export async function getKYCDocumentURL(filePath: string): Promise<{
  url: string | null;
  error: string | null;
}> {
  try {
    const { data, error } = await supabase.storage
      .from('kyc-documents')
      .createSignedUrl(filePath, 3600); // 1 hour expiry

    if (error) {
      return { url: null, error: error.message };
    }

    return { url: data.signedUrl, error: null };
  } catch (err: any) {
    return { url: null, error: err.message || 'Failed to generate signed URL' };
  }
}

/**
 * Download KYC document
 */
export async function downloadKYCDocument(filePath: string): Promise<{
  data: Blob | null;
  error: string | null;
}> {
  try {
    const { data, error } = await supabase.storage.from('kyc-documents').download(filePath);

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (err: any) {
    return { data: null, error: err.message || 'Failed to download document' };
  }
}

/**
 * Fetch all users with pending KYC status
 */
export async function fetchPendingKYC(): Promise<{
  users: UserProfile[];
  error: string | null;
}> {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('kyc_status', 'pending')
      .order('kyc_submitted_at', { ascending: true });

    if (error) {
      return { users: [], error: error.message };
    }

    return { users: data as UserProfile[], error: null };
  } catch (err: any) {
    return { users: [], error: err.message || 'Failed to fetch pending KYC' };
  }
}

/**
 * Approve KYC application
 * - Updates user KYC status to 'approved'
 * - Assigns initial balance to wallet
 * - Creates transaction record
 */
export async function approveKYC(request: KYCApprovalRequest): Promise<{
  success: boolean;
  error: string | null;
}> {
  const { userId, initialBalance, reviewedBy } = request;

  try {
    // Update user KYC status
    const { error: userError } = await supabase
      .from('users')
      .update({
        kyc_status: 'approved',
        kyc_reviewed_at: new Date().toISOString(),
        kyc_reviewed_by: reviewedBy,
      })
      .eq('id', userId);

    if (userError) {
      return { success: false, error: userError.message };
    }

    // Get current wallet
    const { data: wallet, error: walletFetchError } = await supabase
      .from('wallets')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (walletFetchError) {
      return { success: false, error: 'Wallet not found' };
    }

    const balanceBefore = wallet.balance;

    // Update wallet balance
    const { error: walletError } = await supabase
      .from('wallets')
      .update({
        balance: initialBalance,
        equity: initialBalance,
        margin_free: initialBalance,
      })
      .eq('user_id', userId);

    if (walletError) {
      // Rollback KYC approval
      await supabase.from('users').update({ kyc_status: 'pending' }).eq('id', userId);

      return { success: false, error: walletError.message };
    }

    // Create transaction record
    const { error: transactionError } = await supabase.from('transactions').insert({
      user_id: userId,
      type: 'admin_credit',
      amount: initialBalance,
      balance_before: balanceBefore,
      balance_after: initialBalance,
      admin_note: 'Initial balance upon KYC approval',
      created_by: reviewedBy,
    });

    if (transactionError) {
      console.error('Failed to create transaction record:', transactionError);
      // Don't rollback for transaction logging failure
    }

    return { success: true, error: null };
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to approve KYC' };
  }
}

/**
 * Reject KYC application
 * - Updates user KYC status to 'rejected'
 * - Stores rejection reason
 */
export async function rejectKYC(request: KYCRejectionRequest): Promise<{
  success: boolean;
  error: string | null;
}> {
  const { userId, rejectionReason, reviewedBy } = request;

  try {
    const { error } = await supabase
      .from('users')
      .update({
        kyc_status: 'rejected',
        kyc_reviewed_at: new Date().toISOString(),
        kyc_reviewed_by: reviewedBy,
        kyc_rejection_reason: rejectionReason,
      })
      .eq('id', userId);

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, error: null };
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to reject KYC' };
  }
}

/**
 * Get KYC statistics
 */
export async function getKYCStats(): Promise<{
  pending: number;
  approved: number;
  rejected: number;
  error: string | null;
}> {
  try {
    const { count: pendingCount, error: pendingError } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true })
      .eq('kyc_status', 'pending');

    const { count: approvedCount, error: approvedError } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true })
      .eq('kyc_status', 'approved');

    const { count: rejectedCount, error: rejectedError } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true })
      .eq('kyc_status', 'rejected');

    if (pendingError || approvedError || rejectedError) {
      return { pending: 0, approved: 0, rejected: 0, error: 'Failed to fetch stats' };
    }

    return {
      pending: pendingCount || 0,
      approved: approvedCount || 0,
      rejected: rejectedCount || 0,
      error: null,
    };
  } catch (err: any) {
    return { pending: 0, approved: 0, rejected: 0, error: err.message };
  }
}
