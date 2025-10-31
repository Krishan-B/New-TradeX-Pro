import { Link } from 'react-router-dom'

export default function KYCSubmitted() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex items-center justify-center">
      <div className="bg-bg-secondary p-8 rounded-lg border border-border-color w-full max-w-2xl text-center">
        <div className="text-6xl mb-4">✓</div>
        <h1 className="text-2xl font-bold mb-4">Application Submitted Successfully!</h1>
        <p className="text-text-secondary mb-6">
          Your KYC documents are under review. This typically takes 1-2 business days.
        </p>
        <Link to="/dashboard" className="bg-brand hover:bg-blue-600 text-white px-6 py-2 rounded-lg inline-block">
          Go to Dashboard
        </Link>
      </div>
    </div>
  )
}
