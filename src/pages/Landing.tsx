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
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <MainNavigation />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-black text-white min-h-screen flex items-center">
        {/* Pattern Background */}
        <div className="absolute inset-0">
          <div className="grid grid-cols-12 gap-2">
            {Array.from({ length: 144 }).map((_, i) => (
              <div
                key={i}
                className="text-[#39ff14] text-4xl font-bold opacity-[0.15] transform transition-all duration-1000"
                style={{
                  opacity: Math.random() * 0.3 + 0.1,
                  animation: `pulse ${Math.random() * 2 + 2}s infinite`,
                }}
              >
                +
              </div>
            ))}
          </div>
        </div>

        {/* Earth Background */}
        <div className="absolute bottom-0 w-full h-[60vh] bg-[url('/images/earth-space.jpg')] bg-cover bg-bottom opacity-50 mix-blend-screen">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-32 relative">
          <div className="max-w-6xl mx-auto text-center">
            {/* Bloomberg Partnership */}
            <div className="mb-12 opacity-90">
              <p className="text-white/70 mb-3 tracking-wider text-lg">
                Produced in Partnership with
              </p>
              <img
                src="/images/bloomberg-media-studios.svg"
                alt="Bloomberg Media Studios"
                className="h-14 mx-auto filter brightness-0 invert"
              />
            </div>

            {/* IC Your Trade 5 Logo & Content */}
            <div className="mb-16 transform">
              <div className="text-[120px] font-black tracking-tight leading-none mb-8">
                <span className="text-white">IC YOUR TRADE</span>
                <span className="text-[#39ff14] ml-4 animate-pulse">5</span>
              </div>
              <p className="text-3xl text-white/90 mb-12 font-light tracking-wide">
                Explore the latest season of ICYT with leading experts.
              </p>

              {/* Video Player */}
              <div className="relative w-full max-w-5xl mx-auto mb-12 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(57,255,20,0.15)]">
                <div className="aspect-w-16 aspect-h-9 bg-black">
                  <iframe
                    src="https://www.youtube.com/embed/your-video-id?autoplay=0&controls=1&modestbranding=1"
                    title="IC Your Trade 5"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>

              {/* CTA Button */}
              <div className="flex justify-center">
                <Button
                  size="xl"
                  className="bg-[#39ff14] text-black transition-all duration-300 h-16 px-16 text-xl font-bold rounded-lg hover:scale-105 hover:shadow-[0_0_30px_rgba(57,255,20,0.5)] tracking-wide"
                >
                  Watch Now
                </Button>
              </div>
            </div>
          </div>
          {/* Bottom Stats Bar */}
          <div className="fixed bottom-0 left-0 right-0 bg-black/90 border-t border-[#39ff14]/20 backdrop-blur-md z-50">
            <div className="container mx-auto px-4 py-4 flex flex-wrap md:flex-nowrap justify-between items-center gap-6">
              {/* Trustpilot Rating */}
              <div className="flex items-center gap-3">
                <img
                  src="/images/badges/trustpilot.svg"
                  alt="Trustpilot"
                  className="h-6 brightness-0 invert"
                />
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-[#39ff14] text-xl">
                      ★
                    </span>
                  ))}
                </div>
                <a
                  href="#"
                  className="text-sm text-white hover:text-[#39ff14] transition-colors duration-200"
                >
                  Excellent on Trustpilot
                </a>
              </div>

              {/* Open Account Button */}
              <Button className="bg-[#39ff14] hover:bg-[#39ff14]/90 text-black transition-all duration-300 px-8 py-3 rounded-lg font-bold hover:shadow-[0_0_20px_rgba(57,255,20,0.3)] hover:scale-105">
                Open an Account
              </Button>

              {/* Live Support */}
              <button className="flex items-center gap-2 text-white hover:text-[#39ff14] transition-colors duration-200">
                <span className="material-icons">chat</span>
                <span className="text-sm font-bold">24/7 Support</span>
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* Trust Indicators */}
      <section className="bg-black/50 py-12 border-y border-[#39ff14]/10">
        <div className="container mx-auto px-4">
          <TrustIndicators className="max-w-4xl mx-auto" />
        </div>
      </section>
      {/* Key Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16">
        <div className="bg-black p-6 rounded-xl border border-[#39ff14]/20 hover:border-[#39ff14]/40 transition-all duration-300">
          <div className="text-4xl font-bold text-[#39ff14] mb-2">5</div>
          <div className="text-sm text-white/70">Asset Classes</div>
        </div>
        <div className="bg-black p-6 rounded-xl border border-[#39ff14]/20 hover:border-[#39ff14]/40 transition-all duration-300">
          <div className="text-4xl font-bold text-[#39ff14] mb-2">17+</div>
          <div className="text-sm text-white/70">Symbols</div>
        </div>
        <div className="bg-black p-6 rounded-xl border border-[#39ff14]/20 hover:border-[#39ff14]/40 transition-all duration-300">
          <div className="text-4xl font-bold text-[#39ff14] mb-2">1:500</div>
          <div className="text-sm text-white/70">Max Leverage</div>
        </div>
        <div className="bg-black p-6 rounded-xl border border-[#39ff14]/20 hover:border-[#39ff14]/40 transition-all duration-300">
          <div className="text-4xl font-bold text-[#39ff14] mb-2">24/5</div>
          <div className="text-sm text-white/70">Trading Hours</div>
        </div>
      </div>{' '}
      {/* Chat Widget */}
      {/* Chat Widget */}
      <div className="fixed bottom-24 right-6 z-50">
        <div className="flex flex-col items-end space-y-3">
          <div className="bg-white rounded-lg p-3 shadow-lg max-w-xs">
            <p className="text-black text-sm">Hi!</p>
          </div>
          <div className="bg-white rounded-lg p-3 shadow-lg max-w-xs">
            <p className="text-black text-sm">How can I help you?</p>
          </div>
          <button className="w-14 h-14 bg-[#39ff14] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(57,255,20,0.3)] hover:shadow-[0_0_30px_rgba(57,255,20,0.5)] transition-all duration-300 hover:scale-105">
            <span className="material-icons text-black text-2xl">chat</span>
          </button>
        </div>
      </div>
      {/* Trading Features Section */}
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
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Comprehensive Education</h3>
              <p className="text-text-secondary">Learn from industry experts and master trading</p>
            </div>
          </div>
        </div>
      </section>
      {/* How It Works Section */}
      <section className="bg-black py-20 border-y border-[#39ff14]/10">
        <div className="container mx-auto px-4">
          <h3 className="text-5xl font-black text-center mb-4 tracking-tight">How It Works</h3>
          <p className="text-center text-white/70 mb-12 max-w-2xl mx-auto text-lg">
            Get started in minutes with our streamlined onboarding process
          </p>

          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
              <div className="flex-shrink-0 w-16 h-16 bg-[#39ff14] text-black rounded-full flex items-center justify-center text-2xl font-black shadow-[0_0_20px_rgba(57,255,20,0.3)]">
                1
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h3 className="text-6xl font-black mb-6 tracking-tight">
          Ready to Start Your Trading Journey?
        </h3>
        <p className="text-2xl text-white/70 mb-10 max-w-2xl mx-auto font-light">
          Join traders worldwide learning to trade with zero risk
        </p>
        <Link to="/register">
          <Button
            size="xl"
            className="bg-[#39ff14] hover:bg-[#39ff14]/90 text-black h-16 px-16 text-xl font-bold rounded-lg hover:shadow-[0_0_30px_rgba(57,255,20,0.5)] hover:scale-105 transition-all duration-300"
          >
            Create Free Account
          </Button>
        </Link>
        <p className="text-sm text-white/50 mt-6">
          No credit card required • Virtual funds provided after KYC approval
        </p>
      </section>
      {/* Legal Disclaimer */}
      <section className="bg-black border-t border-[#39ff14]/10 py-8">
        <div className="container mx-auto px-4">
          <div className="p-6 bg-[#39ff14]/5 border border-[#39ff14]/20 rounded-xl">
            <p className="text-sm text-white/70 text-center">
              <span className="font-bold text-[#39ff14]">⚠️ DISCLAIMER:</span> {LEGAL_DISCLAIMER}
            </p>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-black border-t border-[#39ff14]/10 py-8 mb-16">
        <div className="container mx-auto px-4 text-center text-white/50 text-sm">
          <p>&copy; 2025 {APP_NAME}. All rights reserved.</p>
          <p className="mt-2">Paper trading platform for educational purposes only.</p>
        </div>
      </footer>
      {/* Fixed Action Bar */}
      <FixedActionBar />
    </div>
  );
}
