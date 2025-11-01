import { useState, useEffect, useMemo } from 'react';
import {
  Tabs,
  Table,
  Button,
  Modal,
  TextInput,
  Select,
  Textarea,
  Badge,
  Alert,
  NumberInput,
} from '@mantine/core';
import { useAuthStore } from '../store/authStore';
import { supabase } from '../services/supabase';
import { UserProfile, KYCDocument } from '../types/user';
import {
  fetchPendingKYC,
  fetchUserKYCDocuments,
  getKYCDocumentURL,
  approveKYC,
  rejectKYC,
  getKYCStats,
} from '../services/kyc';
import { formatDate } from '../utils/formatting';

export default function Admin() {
  const { user, profile, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState<string>('kyc');

  // KYC Review State
  const [pendingKYC, setPendingKYC] = useState<UserProfile[]>([]);
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [userDocuments, setUserDocuments] = useState<KYCDocument[]>([]);
  const [documentURLs, setDocumentURLs] = useState<Record<string, string>>({});
  const [showKYCModal, setShowKYCModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [initialBalance, setInitialBalance] = useState(50000);

  // User Management State
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [userFilter, setUserFilter] = useState<'all' | 'active' | 'suspended' | 'closed'>('all');
  const [userSearch, setUserSearch] = useState('');

  // Balance Management State
  const [selectedBalanceUser, setSelectedBalanceUser] = useState<UserProfile | null>(null);
  const [balanceSearchQuery, setBalanceSearchQuery] = useState('');
  const [balanceSearchResults, setBalanceSearchResults] = useState<UserProfile[]>([]);
  const [transactionType, setTransactionType] = useState<'credit' | 'debit'>('credit');
  const [transactionAmount, setTransactionAmount] = useState<number>(0);
  const [transactionNote, setTransactionNote] = useState('');

  // System Overview State
  const [systemStats, setSystemStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    suspendedUsers: 0,
    closedUsers: 0,
    kycPending: 0,
    kycApproved: 0,
    kycRejected: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // stable 'now' value to keep render pure
  const now = useMemo(() => Date.now(), []);

  // hoisted functions (moved above the effect) so they can be referenced safely
  async function loadPendingKYC() {
    setLoading(true);
    const { users, error } = await fetchPendingKYC();
    if (error) {
      setError(error);
    } else {
      setPendingKYC(users);
    }
    setLoading(false);
  }

  async function loadAllUsers() {
    setLoading(true);
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setAllUsers(data as UserProfile[]);
    }
    setLoading(false);
  }

  async function loadSystemStats() {
    setLoading(true);
    const { data: users, error } = await supabase.from('users').select('*');

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    const stats = await getKYCStats();

    setSystemStats({
      totalUsers: users.length,
      activeUsers: users.filter((u) => u.account_status === 'active').length,
      suspendedUsers: users.filter((u) => u.account_status === 'suspended').length,
      closedUsers: users.filter((u) => u.account_status === 'closed').length,
      kycPending: stats.pending,
      kycApproved: stats.approved,
      kycRejected: stats.rejected,
    });

    setLoading(false);
  }

  // Load pending KYC on mount
  useEffect(() => {
    if (activeTab === 'kyc') {
      loadPendingKYC();
    } else if (activeTab === 'users') {
      loadAllUsers();
    } else if (activeTab === 'overview') {
      loadSystemStats();
    }
  }, [activeTab]);

  const openKYCReview = async (user: UserProfile) => {
    setSelectedUser(user);
    setShowKYCModal(true);

    // Fetch user's KYC documents
    const { documents, error } = await fetchUserKYCDocuments(user.id);
    if (error) {
      setError(error);
      return;
    }

    setUserDocuments(documents);

    // Generate signed URLs for documents
    const urls: Record<string, string> = {};
    for (const doc of documents) {
      const { url, error: urlError } = await getKYCDocumentURL(doc.file_path);
      if (!urlError && url) {
        urls[doc.id] = url;
      }
    }
    setDocumentURLs(urls);
  };

  const handleApproveKYC = async () => {
    if (!selectedUser || !user) return;

    setLoading(true);
    setError(null);

    const { error: approvalError } = await approveKYC({
      userId: selectedUser.id,
      initialBalance,
      reviewedBy: user.id,
    });

    if (approvalError) {
      setError(approvalError);
    } else {
      setSuccess(`KYC approved for ${selectedUser.email}`);
      setShowKYCModal(false);
      loadPendingKYC();
    }

    setLoading(false);
  };

  const handleRejectKYC = async () => {
    if (!selectedUser || !user) return;

    if (!rejectionReason || rejectionReason.length < 10) {
      setError('Rejection reason must be at least 10 characters');
      return;
    }

    setLoading(true);
    setError(null);

    const { error: rejectionError } = await rejectKYC({
      userId: selectedUser.id,
      rejectionReason,
      reviewedBy: user.id,
    });

    if (rejectionError) {
      setError(rejectionError);
    } else {
      setSuccess(`KYC rejected for ${selectedUser.email}`);
      setShowRejectModal(false);
      setShowKYCModal(false);
      setRejectionReason('');
      loadPendingKYC();
    }

    setLoading(false);
  };

  const searchUsers = async (query: string) => {
    if (query.length < 2) {
      setBalanceSearchResults([]);
      return;
    }

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .or(`email.ilike.%${query}%,full_name.ilike.%${query}%`)
      .limit(10);

    if (!error && data) {
      setBalanceSearchResults(data as UserProfile[]);
    }
  };

  const selectBalanceUser = async (user: UserProfile) => {
    setSelectedBalanceUser(user);
    setBalanceSearchResults([]);
    setBalanceSearchQuery(user.email);
  };

  const handleBalanceAdjustment = async () => {
    if (!selectedBalanceUser || !user) return;

    if (transactionAmount <= 0) {
      setError('Amount must be greater than 0');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Get current wallet
      const { data: wallet, error: walletError } = await supabase
        .from('wallets')
        .select('*')
        .eq('user_id', selectedBalanceUser.id)
        .single();

      if (walletError || !wallet) {
        setError('Wallet not found');
        setLoading(false);
        return;
      }

      // Validate debit amount
      if (transactionType === 'debit' && transactionAmount > wallet.balance) {
        setError('Debit amount cannot exceed current balance');
        setLoading(false);
        return;
      }

      const balanceBefore = wallet.balance;
      const newBalance =
        transactionType === 'credit'
          ? balanceBefore + transactionAmount
          : balanceBefore - transactionAmount;

      // Update wallet
      const { error: updateError } = await supabase
        .from('wallets')
        .update({
          balance: newBalance,
          equity: newBalance,
          margin_free: newBalance - wallet.margin_used,
        })
        .eq('user_id', selectedBalanceUser.id);

      if (updateError) {
        setError(updateError.message);
        setLoading(false);
        return;
      }

      // Create transaction record
      await supabase.from('transactions').insert({
        user_id: selectedBalanceUser.id,
        type: transactionType === 'credit' ? 'admin_credit' : 'admin_debit',
        amount: transactionType === 'credit' ? transactionAmount : -transactionAmount,
        balance_before: balanceBefore,
        balance_after: newBalance,
        admin_note: transactionNote || `${transactionType} by admin`,
        created_by: user.id,
      });

      setSuccess(`Balance ${transactionType}ed successfully for ${selectedBalanceUser.email}`);
      setTransactionAmount(0);
      setTransactionNote('');
      setSelectedBalanceUser(null);
      setBalanceSearchQuery('');
    } catch (err: any) {
      setError(err.message || 'Failed to adjust balance');
    }

    setLoading(false);
  };

  const filteredUsers = allUsers.filter((user) => {
    const matchesFilter = userFilter === 'all' || user.account_status === userFilter;

    const matchesSearch =
      userSearch === '' ||
      user.email.toLowerCase().includes(userSearch.toLowerCase()) ||
      user.full_name?.toLowerCase().includes(userSearch.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      {/* Header */}
      <header className="border-b border-border-color bg-bg-tertiary px-8 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-brand">TradeX Pro - Admin Panel</h1>
            <p className="text-sm text-text-secondary">
              Welcome, {profile?.full_name || user?.email}
            </p>
          </div>
          <Button onClick={logout} variant="outline" className="border-border-color">
            Logout
          </Button>
        </div>
      </header>

      {/* Alerts */}
      <div className="px-8 pt-4">
        {error && (
          <Alert color="red" className="mb-4" onClose={() => setError(null)} withCloseButton>
            {error}
          </Alert>
        )}
        {success && (
          <Alert color="green" className="mb-4" onClose={() => setSuccess(null)} withCloseButton>
            {success}
          </Alert>
        )}
      </div>

      {/* Tabs */}
      <div className="px-8 py-6">
        <Tabs value={activeTab} onChange={(value) => setActiveTab(value || 'kyc')}>
          <Tabs.List>
            <Tabs.Tab value="kyc">
              KYC Review
              {pendingKYC.length > 0 && (
                <Badge color="red" size="sm" className="ml-2">
                  {pendingKYC.length}
                </Badge>
              )}
            </Tabs.Tab>
            <Tabs.Tab value="users">User Management</Tabs.Tab>
            <Tabs.Tab value="balance">Balance Management</Tabs.Tab>
            <Tabs.Tab value="overview">System Overview</Tabs.Tab>
          </Tabs.List>

          {/* Tab 1: KYC Review */}
          <Tabs.Panel value="kyc" pt="lg">
            <h2 className="text-xl font-bold mb-4">Pending KYC Submissions</h2>

            {loading && <p className="text-text-secondary">Loading...</p>}

            {!loading && pendingKYC.length === 0 && (
              <p className="text-text-secondary">No pending KYC submissions</p>
            )}

            {!loading && pendingKYC.length > 0 && (
              <Table className="bg-bg-secondary">
                <thead>
                  <tr>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Country</th>
                    <th>Submitted Date</th>
                    <th>Days Pending</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingKYC.map((user) => {
                    const submittedDate = new Date(user.kyc_submitted_at!);
                    const daysPending = Math.floor(
                      (now - submittedDate.getTime()) / (1000 * 60 * 60 * 24)
                    );

                    return (
                      <tr key={user.id}>
                        <td>{user.full_name}</td>
                        <td>{user.email}</td>
                        <td>{user.country}</td>
                        <td>{formatDate(user.kyc_submitted_at!)}</td>
                        <td>
                          <Badge color={daysPending > 2 ? 'red' : 'yellow'}>
                            {daysPending} days
                          </Badge>
                        </td>
                        <td>
                          <Button
                            size="sm"
                            onClick={() => openKYCReview(user)}
                            className="bg-brand"
                          >
                            Review
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            )}
          </Tabs.Panel>

          {/* Tab 2: User Management */}
          <Tabs.Panel value="users" pt="lg">
            <h2 className="text-xl font-bold mb-4">User Management</h2>

            <div className="flex gap-4 mb-4">
              <Select
                value={userFilter}
                onChange={(value) => setUserFilter(value as any)}
                data={[
                  { value: 'all', label: 'All Users' },
                  { value: 'active', label: 'Active' },
                  { value: 'suspended', label: 'Suspended' },
                  { value: 'closed', label: 'Closed' },
                ]}
                className="w-48"
              />
              <TextInput
                placeholder="Search by email or name..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="flex-1"
              />
            </div>

            {loading && <p className="text-text-secondary">Loading...</p>}

            {!loading && filteredUsers.length === 0 && (
              <p className="text-text-secondary">No users found</p>
            )}

            {!loading && filteredUsers.length > 0 && (
              <Table className="bg-bg-secondary">
                <thead>
                  <tr>
                    <th>Email</th>
                    <th>Full Name</th>
                    <th>KYC Status</th>
                    <th>Account Status</th>
                    <th>Registration Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td>{user.email}</td>
                      <td>{user.full_name}</td>
                      <td>
                        <Badge
                          color={
                            user.kyc_status === 'approved'
                              ? 'green'
                              : user.kyc_status === 'rejected'
                              ? 'red'
                              : 'yellow'
                          }
                        >
                          {user.kyc_status}
                        </Badge>
                      </td>
                      <td>
                        <Badge
                          color={
                            user.account_status === 'active'
                              ? 'green'
                              : user.account_status === 'suspended'
                              ? 'gray'
                              : 'red'
                          }
                        >
                          {user.account_status}
                        </Badge>
                      </td>
                      <td>{formatDate(user.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </Tabs.Panel>

          {/* Tab 3: Balance Management */}
          <Tabs.Panel value="balance" pt="lg">
            <h2 className="text-xl font-bold mb-4">Balance Management</h2>

            <div className="bg-bg-secondary p-6 rounded-lg border border-border-color mb-6">
              <h3 className="font-bold mb-4">User Selection</h3>
              <TextInput
                label="Search User"
                placeholder="Enter email or name..."
                value={balanceSearchQuery}
                onChange={(e) => {
                  setBalanceSearchQuery(e.target.value);
                  searchUsers(e.target.value);
                }}
                className="mb-2"
              />

              {balanceSearchResults.length > 0 && (
                <div className="bg-bg-tertiary border border-border-color rounded mt-2">
                  {balanceSearchResults.map((user) => (
                    <div
                      key={user.id}
                      className="p-3 hover:bg-bg-secondary cursor-pointer border-b border-border-color last:border-0"
                      onClick={() => selectBalanceUser(user)}
                    >
                      <div className="font-bold">{user.full_name}</div>
                      <div className="text-sm text-text-secondary">{user.email}</div>
                    </div>
                  ))}
                </div>
              )}

              {selectedBalanceUser && (
                <div className="mt-4 p-4 bg-bg-tertiary rounded">
                  <h4 className="font-bold mb-2">Selected User</h4>
                  <p className="text-sm">
                    <strong>Name:</strong> {selectedBalanceUser.full_name}
                  </p>
                  <p className="text-sm">
                    <strong>Email:</strong> {selectedBalanceUser.email}
                  </p>
                </div>
              )}
            </div>

            {selectedBalanceUser && (
              <div className="bg-bg-secondary p-6 rounded-lg border border-border-color">
                <h3 className="font-bold mb-4">Balance Adjustment</h3>

                <Select
                  label="Transaction Type"
                  value={transactionType}
                  onChange={(value) => setTransactionType(value as 'credit' | 'debit')}
                  data={[
                    { value: 'credit', label: 'Credit (Add Funds)' },
                    { value: 'debit', label: 'Debit (Remove Funds)' },
                  ]}
                  className="mb-4"
                />

                <NumberInput
                  label="Amount"
                  value={transactionAmount}
                  onChange={(value) => setTransactionAmount(Number(value))}
                  min={0.01}
                  max={1000000}
                  step={100}
                  decimalScale={2}
                  className="mb-4"
                  prefix="$"
                />

                <Textarea
                  label="Note (Optional)"
                  placeholder="Reason for adjustment..."
                  value={transactionNote}
                  onChange={(e) => setTransactionNote(e.target.value)}
                  maxLength={500}
                  className="mb-4"
                />

                <Button
                  onClick={handleBalanceAdjustment}
                  loading={loading}
                  disabled={loading || transactionAmount <= 0}
                  className="bg-brand"
                >
                  Submit {transactionType === 'credit' ? 'Credit' : 'Debit'}
                </Button>
              </div>
            )}
          </Tabs.Panel>

          {/* Tab 4: System Overview */}
          <Tabs.Panel value="overview" pt="lg">
            <h2 className="text-xl font-bold mb-4">System Overview</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-bg-secondary p-6 rounded-lg border border-border-color">
                <div className="text-sm text-text-secondary mb-1">Total Users</div>
                <div className="text-3xl font-bold text-brand">{systemStats.totalUsers}</div>
              </div>

              <div className="bg-bg-secondary p-6 rounded-lg border border-border-color">
                <div className="text-sm text-text-secondary mb-1">Active Users</div>
                <div className="text-3xl font-bold text-success">{systemStats.activeUsers}</div>
              </div>

              <div className="bg-bg-secondary p-6 rounded-lg border border-border-color">
                <div className="text-sm text-text-secondary mb-1">Suspended</div>
                <div className="text-3xl font-bold text-warning">{systemStats.suspendedUsers}</div>
              </div>

              <div className="bg-bg-secondary p-6 rounded-lg border border-border-color">
                <div className="text-sm text-text-secondary mb-1">Closed</div>
                <div className="text-3xl font-bold text-danger">{systemStats.closedUsers}</div>
              </div>
            </div>

            <h3 className="text-lg font-bold mb-4">KYC Status</h3>
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-bg-secondary p-6 rounded-lg border border-border-color">
                <div className="text-sm text-text-secondary mb-1">Pending</div>
                <div className="text-3xl font-bold text-warning">{systemStats.kycPending}</div>
              </div>

              <div className="bg-bg-secondary p-6 rounded-lg border border-border-color">
                <div className="text-sm text-text-secondary mb-1">Approved</div>
                <div className="text-3xl font-bold text-success">{systemStats.kycApproved}</div>
              </div>

              <div className="bg-bg-secondary p-6 rounded-lg border border-border-color">
                <div className="text-sm text-text-secondary mb-1">Rejected</div>
                <div className="text-3xl font-bold text-danger">{systemStats.kycRejected}</div>
              </div>
            </div>
          </Tabs.Panel>
        </Tabs>
      </div>

      {/* KYC Review Modal */}
      <Modal
        opened={showKYCModal}
        onClose={() => setShowKYCModal(false)}
        title="KYC Review"
        size="xl"
      >
        {selectedUser && (
          <div>
            <h3 className="font-bold mb-4">User Information</h3>
            <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
              <div>
                <strong>Full Name:</strong> {selectedUser.full_name}
              </div>
              <div>
                <strong>Email:</strong> {selectedUser.email}
              </div>
              <div>
                <strong>Phone:</strong> {selectedUser.phone}
              </div>
              <div>
                <strong>Date of Birth:</strong> {formatDate(selectedUser.date_of_birth!)}
              </div>
              <div>
                <strong>Country:</strong> {selectedUser.country}
              </div>
              <div>
                <strong>Trading Experience:</strong> {selectedUser.trading_experience}
              </div>
            </div>

            <h3 className="font-bold mb-4">Documents</h3>
            <div className="space-y-4 mb-6">
              {userDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-bg-secondary p-4 rounded border border-border-color"
                >
                  <div className="font-bold mb-2">
                    {doc.document_type === 'proof_of_identity'
                      ? 'Proof of Identity'
                      : 'Proof of Address'}
                  </div>
                  <div className="text-sm text-text-secondary mb-2">
                    {doc.file_name} ({(doc.file_size / 1024 / 1024).toFixed(2)} MB)
                  </div>
                  {documentURLs[doc.id] && (
                    <a
                      href={documentURLs[doc.id]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand hover:underline text-sm"
                    >
                      View Document
                    </a>
                  )}
                </div>
              ))}
            </div>

            <NumberInput
              label="Initial Balance"
              value={initialBalance}
              onChange={(value) => setInitialBalance(Number(value))}
              min={1000}
              max={100000}
              step={1000}
              className="mb-6"
              prefix="$"
            />

            <div className="flex gap-4">
              <Button
                onClick={handleApproveKYC}
                loading={loading}
                disabled={loading}
                className="flex-1 bg-success"
              >
                Approve KYC
              </Button>
              <Button
                onClick={() => setShowRejectModal(true)}
                disabled={loading}
                className="flex-1 bg-danger"
              >
                Reject KYC
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Rejection Modal */}
      <Modal
        opened={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        title="Reject KYC Application"
        size="md"
      >
        <Select
          label="Common Reasons"
          placeholder="Select a reason or type below"
          data={[
            'Document quality too poor',
            'Document expired',
            'Name mismatch between documents',
            'Address not clearly visible',
            'Underage (must be 18+)',
            'Other (specify below)',
          ]}
          onChange={(value) => value && setRejectionReason(value)}
          className="mb-4"
        />

        <Textarea
          label="Rejection Reason"
          placeholder="Provide detailed reason for rejection (min 10 characters)..."
          value={rejectionReason}
          onChange={(e) => setRejectionReason(e.target.value)}
          minLength={10}
          maxLength={500}
          required
          className="mb-4"
        />

        <div className="flex gap-4">
          <Button onClick={() => setShowRejectModal(false)} variant="outline" className="flex-1">
            Cancel
          </Button>
          <Button
            onClick={handleRejectKYC}
            loading={loading}
            disabled={loading || rejectionReason.length < 10}
            className="flex-1 bg-danger"
          >
            Confirm Rejection
          </Button>
        </div>
      </Modal>
    </div>
  );
}
