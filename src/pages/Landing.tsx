import { Link } from 'react-router-dom';
import { Button } from '@mantine/core';
import { APP_NAME, LEGAL_DISCLAIMER } from '../config/constants';
import MainNavigation from '../components/navigation/MainNavigation';
import { NavigationProvider } from '../components/navigation/NavigationContext';
import FixedActionBar from '../components/layout/FixedActionBar';
import { TrustIndicators } from '../components/common/TrustIndicators';

export default function Landing() {
  // Wrap the entire page in NavigationProvider
  return <NavigationProvider>{renderContent()}</NavigationProvider>;
}

function renderContent() {
  return (
    <div className="min-h-screen bg-white text-text-dark">
      {/* Header */}
      <MainNavigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand to-brand-secondary text-white">
        {/* Globe Background */}
        <div className="absolute inset-0 opacity-20">
          <img src="/images/globe-bg.svg" alt="" className="w-full h-full object-cover" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-24 relative">
          <div className="max-w-5xl mx-auto text-center">
            {/* Partner Badge */}
            <div className="inline-flex items-center bg-white/10 rounded-full px-4 py-1 mb-8">
              <span className="text-sm opacity-90">Produced in partnership with Bloomberg</span>
            </div>

            {/* Main Title */}
            <h2 className="text-5xl md:text-7xl font-bold font-heading mb-6">TX Your Trade 5</h2>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Explore the latest season of TXYT with leading experts
            </p>

            {/* Video Player */}
            <div className="relative w-full max-w-4xl mx-auto mb-12 rounded-lg overflow-hidden shadow-2xl">
              <div className="aspect-w-16 aspect-h-9 bg-black/50">
                <iframe
                  src="https://www.youtube.com/embed/your-video-id?autoplay=0&controls=1&modestbranding=1"
                  title="TradeX Pro Platform Tour"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/demo">
                <Button
                  size="xl"
                  className="bg-white text-brand hover:bg-white/90 h-14 px-8 text-lg font-bold"
                >
                  Watch Now
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="w-full border-t border-white/10 bg-white/5 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex flex-wrap md:flex-nowrap justify-between items-center gap-6">
            {/* Trustpilot Rating */}
            <div className="flex items-center gap-2">
              <img src="/images/badges/trustpilot-stars.svg" alt="5 Star Rating" className="h-6" />
              <span className="text-sm opacity-90">Excellent on Trustpilot</span>
            </div>

            {/* Social Proof Stats */}
            <div className="flex flex-wrap gap-8">
              <div className="flex flex-col">
                <span className="text-xl font-bold">$1.1T+</span>
                <span className="text-sm opacity-90">Monthly Volume</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold">89,000+</span>
                <span className="text-sm opacity-90">Active Clients</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold">0.0 ms</span>
                <span className="text-sm opacity-90">Execution Speed</span>
              </div>
            </div>

            {/* Live Support */}
            <button className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <img src="/images/icons/chat-bubble.svg" alt="Chat" className="h-6 w-6" />
              <span className="text-sm">24/7 Support</span>
            </button>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-bg-secondary py-12">
        <div className="container mx-auto px-4">
          <TrustIndicators className="max-w-4xl mx-auto" />
        </div>
      </section>

      {/* Key Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16">
        <div className="bg-bg-secondary p-4 rounded-lg border border-border-color">
          <div className="text-3xl font-bold text-brand mb-1">5</div>
          <div className="text-sm text-text-secondary">Asset Classes</div>
        </div>
        <div className="bg-bg-secondary p-4 rounded-lg border border-border-color">
          <div className="text-3xl font-bold text-brand mb-1">17+</div>
          <div className="text-sm text-text-secondary">Symbols</div>
        </div>
        <div className="bg-bg-secondary p-4 rounded-lg border border-border-color">
          <div className="text-3xl font-bold text-brand mb-1">1:500</div>
          <div className="text-sm text-text-secondary">Max Leverage</div>
        </div>
        <div className="bg-bg-secondary p-4 rounded-lg border border-border-color">
          <div className="text-3xl font-bold text-brand mb-1">24/5</div>
          <div className="text-sm text-text-secondary">Trading Hours</div>
        </div>
      </div>

      {/* Trading Features Section */}
      <section className="relative py-24 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-white to-gray-50"></div>

        <div className="container mx-auto px-4 relative">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">
              Trade with Confidence
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Experience professional-grade trading with TradingView charts, real-time data, and
              powerful analysis tools
            </p>
          </div>

          {/* Trading Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Forex Card */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48 bg-gradient-to-br from-brand to-brand-secondary p-6">
                <div className="absolute top-4 right-4">
                  <img src="/images/icons/forex.svg" alt="" className="w-12 h-12 text-white" />
                </div>
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-bold text-white mb-2">Forex</h3>
                  <p className="text-white/90">Trade major, minor and exotic pairs</p>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-3 text-sm text-text-secondary">
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-brand mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Leverage up to 1:500
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-brand mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Spreads from 0.0 pips
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-brand mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    60+ currency pairs
                  </li>
                </ul>
                <div className="mt-6">
                  <Link
                    to="/trading/forex"
                    className="text-brand hover:text-brand-secondary font-semibold flex items-center"
                  >
                    Learn More
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Crypto Card */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48 bg-gradient-to-br from-brand to-brand-secondary p-6">
                <div className="absolute top-4 right-4">
                  <img src="/images/icons/crypto.svg" alt="" className="w-12 h-12 text-white" />
                </div>
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-bold text-white mb-2">Cryptocurrency</h3>
                  <p className="text-white/90">24/7 crypto CFD trading</p>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-3 text-sm text-text-secondary">
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-brand mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Leverage up to 1:20
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-brand mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    15+ cryptocurrencies
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-brand mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Commission-free trading
                  </li>
                </ul>
                <div className="mt-6">
                  <Link
                    to="/trading/crypto"
                    className="text-brand hover:text-brand-secondary font-semibold flex items-center"
                  >
                    Learn More
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Shares Card */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48 bg-gradient-to-br from-brand to-brand-secondary p-6">
                <div className="absolute top-4 right-4">
                  <img src="/images/icons/shares.svg" alt="" className="w-12 h-12 text-white" />
                </div>
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-bold text-white mb-2">Share CFDs</h3>
                  <p className="text-white/90">Trade global stocks</p>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-3 text-sm text-text-secondary">
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-brand mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Leverage up to 1:20
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-brand mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    1000+ global shares
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-brand mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Fractional trading
                  </li>
                </ul>
                <div className="mt-6">
                  <Link
                    to="/trading/shares"
                    className="text-brand hover:text-brand-secondary font-semibold flex items-center"
                  >
                    Learn More
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Trading Features */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Advanced Charts */}
            <div className="text-center">
              <div className="w-16 h-16 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-brand"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">TradingView Charts</h3>
              <p className="text-text-secondary">
                Professional charting with advanced technical analysis tools
              </p>
            </div>

            {/* Real-Time Data */}
            <div className="text-center">
              <div className="w-16 h-16 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-brand"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Lightning-Fast Execution</h3>
              <p className="text-text-secondary">Zero commission with competitive spreads</p>
            </div>

            {/* Education */}
            <div className="text-center">
              <div className="w-16 h-16 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-brand"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Trading Education</h3>
              <p className="text-text-secondary">Free webinars, tutorials and trading guides</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-bg-secondary py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-4">How It Works</h3>
          <p className="text-center text-text-secondary mb-12 max-w-2xl mx-auto">
            Get started in minutes with our streamlined onboarding process
          </p>

          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
              <div className="flex-shrink-0 w-16 h-16 bg-brand text-white rounded-full flex items-center justify-center text-2xl font-bold">
                1
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold mb-2">Register Your Account</h4>
                <p className="text-text-secondary">
                  Complete our 4-step registration: account creation, personal information, trading
                  experience, and KYC document upload (passport/ID + proof of address).
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
              <div className="flex-shrink-0 w-16 h-16 bg-brand text-white rounded-full flex items-center justify-center text-2xl font-bold">
                2
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold mb-2">KYC Verification</h4>
                <p className="text-text-secondary">
                  Our admin team reviews your documents within 1-2 business days. You'll receive an
                  email notification once approved with your initial virtual balance.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
              <div className="flex-shrink-0 w-16 h-16 bg-brand text-white rounded-full flex items-center justify-center text-2xl font-bold">
                3
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold mb-2">Start Trading</h4>
                <p className="text-text-secondary">
                  Access the full trading platform with your virtual funds. Practice with real
                  market data, test strategies, and learn without financial risk.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h3 className="text-4xl font-bold mb-4">Ready to Start Your Trading Journey?</h3>
        <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
          Join traders worldwide learning to trade with zero risk
        </p>
        <Link to="/register">
          <Button size="xl" className="bg-brand hover:bg-brand/80 h-14 px-12 text-lg font-bold">
            Create Free Account
          </Button>
        </Link>
        <p className="text-sm text-text-secondary mt-4">
          No credit card required • Virtual funds provided after KYC approval
        </p>
      </section>

      {/* Legal Disclaimer */}
      <section className="bg-bg-tertiary border-t border-border-color py-8">
        <div className="container mx-auto px-4">
          <div className="p-6 bg-warning/10 border border-warning rounded-lg">
            <p className="text-sm text-text-secondary text-center">
              <span className="font-bold text-warning">⚠️ DISCLAIMER:</span> {LEGAL_DISCLAIMER}
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-bg-tertiary border-t border-border-color py-8 mb-16">
        <div className="container mx-auto px-4 text-center text-text-secondary text-sm">
          <p>&copy; 2025 {APP_NAME}. All rights reserved.</p>
          <p className="mt-2">Paper trading platform for educational purposes only.</p>
        </div>
      </footer>

      {/* Fixed Action Bar */}
      <FixedActionBar />
    </div>
  );
}
