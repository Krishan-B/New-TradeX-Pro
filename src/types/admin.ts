import { UserProfile, KYCDocument } from './user';

export interface KYCReviewData {
  user: UserProfile;
  documents: KYCDocument[];
}

export interface KYCApprovalRequest {
  userId: string;
  initialBalance: number;
  reviewedBy: string;
}

export interface KYCRejectionRequest {
  userId: string;
  rejectionReason: string;
  reviewedBy: string;
}

export interface BalanceAdjustment {
  userId: string;
  type: 'credit' | 'debit';
  amount: number;
  note: string;
  adminId: string;
}

export interface SystemStats {
  totalUsers: number;
  activeUsers: number;
  suspendedUsers: number;
  closedUsers: number;
  kycPending: number;
  kycApproved: number;
  kycRejected: number;
  totalVirtualCapital: number;
  activePositions: number;
  totalVolumeInLots: number;
  newRegistrationsToday: number;
  kycApprovalsToday: number;
  ordersExecutedToday: number;
}

export interface ActivityEvent {
  id: string;
  type:
    | 'registration'
    | 'kyc_submission'
    | 'kyc_approval'
    | 'kyc_rejection'
    | 'large_trade'
    | 'stop_out';
  userEmail: string;
  description: string;
  timestamp: string;
}

export interface UserManagementFilters {
  status: 'all' | 'active' | 'suspended' | 'closed';
  search: string;
}
