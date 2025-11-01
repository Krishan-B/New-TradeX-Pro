import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export default function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
  const { isAuthenticated, isAdmin, isLoading, profile, initialize } = useAuthStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="text-text-primary">Loading...</div>
      </div>
    );
  }

  // Not authenticated - redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Admin route but user is not admin
  if (requireAdmin && !isAdmin) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="bg-bg-secondary p-8 rounded-lg border border-border-color">
          <h1 className="text-2xl font-bold text-danger mb-4">Unauthorized Access</h1>
          <p className="text-text-secondary">
            You don't have permission to access the admin panel.
          </p>
        </div>
      </div>
    );
  }

  // User authenticated but KYC pending - redirect to KYC waiting page
  if (!requireAdmin && profile && profile.kyc_status === 'pending') {
    // Allow access to KYC page itself
    if (window.location.pathname !== '/kyc') {
      return <Navigate to="/kyc" replace />;
    }
  }

  // User authenticated but KYC rejected - show rejection message
  if (!requireAdmin && profile && profile.kyc_status === 'rejected') {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="bg-bg-secondary p-8 rounded-lg border border-border-color max-w-2xl">
          <h1 className="text-2xl font-bold text-danger mb-4">KYC Application Rejected</h1>
          <p className="text-text-secondary mb-4">Your KYC application was not approved.</p>
          {profile.kyc_rejection_reason && (
            <div className="bg-danger/10 border border-danger rounded p-4 mb-4">
              <p className="text-sm">
                <strong>Reason:</strong> {profile.kyc_rejection_reason}
              </p>
            </div>
          )}
          <p className="text-text-secondary text-sm">
            Please contact support or resubmit your documents.
          </p>
        </div>
      </div>
    );
  }

  // All checks passed - render protected content
  return <>{children}</>;
}
