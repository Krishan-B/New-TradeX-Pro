import { Button } from '@mantine/core';
import { Link } from 'react-router-dom';

export default function FixedActionBar() {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-lg transform translate-y-0 transition-transform duration-300 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left: Trust Indicators */}
        <div className="flex items-center gap-6">
          <div className="hidden md:block">
            <img src="/images/badges/trustpilot-stars.svg" alt="5 Star Rating" className="h-6" />
            <span className="text-sm text-text-secondary">Excellent on Trustpilot</span>
          </div>
          <div className="text-sm text-text-secondary hidden lg:block">
            <span className="font-bold text-text-dark">24/7</span> Support Available
          </div>
        </div>

        {/* Center: Stats */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="text-center">
            <span className="text-lg font-bold text-brand">$1.1T+</span>
            <span className="text-sm text-text-secondary block">Monthly Volume</span>
          </div>
          <div className="text-center">
            <span className="text-lg font-bold text-brand">89,000+</span>
            <span className="text-sm text-text-secondary block">Active Clients</span>
          </div>
        </div>

        {/* Right: Action Buttons */}
        <div className="flex items-center gap-4">
          <Link to="/demo">
            <Button
              variant="outline"
              className="border-brand text-brand hover:bg-brand hover:text-white transition-colors"
              size="sm"
            >
              Try Free Demo
            </Button>
          </Link>
          <Link to="/register">
            <Button
              className="bg-brand hover:bg-brand-secondary text-white transition-colors"
              size="sm"
            >
              Start Trading
            </Button>
          </Link>
        </div>

        {/* Chat Button */}
        <button className="fixed bottom-20 right-4 bg-brand hover:bg-brand-secondary text-white rounded-full p-3 shadow-lg transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
