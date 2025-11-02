import { useAuthStore } from '../store/authStore';

export default function KYC() {
  const { profile } = useAuthStore();

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex items-center justify-center p-4">
      <div className="bg-bg-secondary p-8 rounded-lg border border-border-color w-full max-w-2xl">
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-warning/20 rounded-full flex items-center justify-center">
            <svg
              className="w-8 h-8 text-warning"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>

        <h1 className="text-2xl font-bold mb-4 text-center">⏳ KYC Review In Progress</h1>
        <p className="text-text-secondary text-center mb-6">Your account is under review.</p>

        <div className="bg-bg-tertiary p-6 rounded-lg border border-border-color mb-6">
          <div className="flex justify-between mb-4">
            <span className="text-text-secondary">Submitted:</span>
            <span className="text-text-primary">
              {profile?.kyc_submitted_at
                ? new Date(profile.kyc_submitted_at).toLocaleString()
                : 'Processing...'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Status:</span>
            <span className="bg-warning/20 text-warning px-3 py-1 rounded-full text-sm">
              Pending Admin Review
            </span>
          </div>
        </div>

        <div className="space-y-4 text-text-secondary text-sm">
          <p>
            We'll notify you via email once your account is approved. This typically takes 1-2
            business days.
          </p>
          <p>After approval, you'll receive virtual funds to start trading on the platform.</p>
        </div>

        <hr className="border-border-color my-6" />

        <div className="text-center text-sm text-text-secondary">
          <p>Need help? Contact our support team:</p>
          <a href="mailto:support@tradexpro.com" className="text-brand hover:underline">
            support@tradexpro.com
          </a>
        </div>
      </div>
    </div>
  );
}
