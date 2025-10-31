import { Link } from 'react-router-dom'
import { Button } from '@mantine/core'

export default function KYCSubmitted() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex items-center justify-center p-4">
      <div className="bg-bg-secondary p-8 rounded-lg border border-border-color w-full max-w-2xl text-center">
        {/* Success Icon */}
        <div className="mb-6 flex justify-center">
          <div className="w-24 h-24 bg-success/20 rounded-full flex items-center justify-center">
            <svg
              className="w-12 h-12 text-success"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-success mb-4">
          Application Submitted Successfully!
        </h1>

        {/* Message */}
        <p className="text-lg text-text-primary mb-2">
          Thank you for registering with TradeX Pro.
        </p>

        <p className="text-text-secondary mb-8">
          Your KYC documents are under review. This typically takes 1-2 business days.
        </p>

        {/* What's Next Section */}
        <div className="bg-bg-tertiary p-6 rounded-lg border border-border-color mb-8 text-left">
          <h2 className="text-xl font-bold mb-4 text-center">What happens next:</h2>
          <ol className="space-y-3 text-text-secondary">
            <li className="flex items-start">
              <span className="flex-shrink-0 w-8 h-8 bg-brand/20 text-brand rounded-full flex items-center justify-center font-bold mr-3">
                1
              </span>
              <span className="pt-1">
                We'll verify your identity documents
              </span>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-8 h-8 bg-brand/20 text-brand rounded-full flex items-center justify-center font-bold mr-3">
                2
              </span>
              <span className="pt-1">
                Once approved, you'll receive virtual funds to start trading
              </span>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-8 h-8 bg-brand/20 text-brand rounded-full flex items-center justify-center font-bold mr-3">
                3
              </span>
              <span className="pt-1">
                You can then access the full trading platform
              </span>
            </li>
          </ol>
        </div>

        {/* Email Notification Info */}
        <p className="text-sm text-text-secondary mb-8">
          You'll receive an email notification once your account is approved.
        </p>

        {/* Action Button */}
        <Link to="/dashboard">
          <Button
            fullWidth
            className="bg-brand hover:bg-brand/80 h-12 text-base font-bold"
          >
            Go to Dashboard
          </Button>
        </Link>

        <p className="text-xs text-text-secondary mt-4">
          Note: You can view your application status on the dashboard
        </p>
      </div>
    </div>
  )
}
