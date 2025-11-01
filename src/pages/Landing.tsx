import { Link } from 'react-router-dom';
import { Button } from '@mantine/core';
import { APP_NAME, APP_DESCRIPTION, LEGAL_DISCLAIMER } from '../config/constants';

export default function Landing() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      {/* Header */}
      <header className="border-b border-border-color bg-bg-tertiary">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-brand">{APP_NAME}</h1>
          <div className="flex gap-4">
            <Link to="/login">
              <Button variant="subtle" className="text-text-primary hover:bg-bg-secondary">
                Login
              </Button>
            </Link>
            <Link to="/register">
              <Button className="bg-brand hover:bg-brand/80">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl md:text-6xl font-bold mb-6 text-text-primary">
          Master Trading Without Risk
        </h2>
        <p className="text-xl md:text-2xl text-text-secondary mb-4 max-w-3xl mx-auto">
          {APP_DESCRIPTION}
        </p>
        <p className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
          IC Markets-inspired platform with real-time market data, professional tools, and virtual
          funds
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
          <Link to="/register">
            <Button size="xl" className="bg-brand hover:bg-brand/80 h-14 px-8 text-lg font-bold">
              Start Trading Now
            </Button>
          </Link>
          <Link to="/login">
            <Button
              size="xl"
              variant="outline"
              className="border-border-color hover:bg-bg-secondary h-14 px-8 text-lg"
            >
              Sign In
            </Button>
          </Link>
        </div>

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
      </section>

      {/* Asset Classes Section */}
      <section className="bg-bg-secondary py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-4">Trade 5 Major Asset Classes</h3>
          <p className="text-center text-text-secondary mb-12 max-w-2xl mx-auto">
            Experience professional-grade trading across multiple markets with realistic spreads and
            leverage
          </p>

          <div className="grid md:grid-cols-5 gap-6">
            <div className="bg-bg-primary p-6 rounded-lg border border-border-color text-center">
              <div className="text-4xl mb-3">📊</div>
              <h4 className="text-xl font-bold mb-2">Forex</h4>
              <p className="text-sm text-text-secondary mb-3">
                Major, minor, and exotic currency pairs
              </p>
              <div className="text-xs text-text-secondary">
                <div>Leverage: up to 1:500</div>
                <div>EURUSD, GBPUSD, USDJPY</div>
              </div>
            </div>

            <div className="bg-bg-primary p-6 rounded-lg border border-border-color text-center">
              <div className="text-4xl mb-3">📈</div>
              <h4 className="text-xl font-bold mb-2">Stocks</h4>
              <p className="text-sm text-text-secondary mb-3">US equities and tech giants</p>
              <div className="text-xs text-text-secondary">
                <div>Leverage: up to 1:20</div>
                <div>AAPL, TSLA, MSFT, GOOGL</div>
              </div>
            </div>

            <div className="bg-bg-primary p-6 rounded-lg border border-border-color text-center">
              <div className="text-4xl mb-3">📉</div>
              <h4 className="text-xl font-bold mb-2">Indices</h4>
              <p className="text-sm text-text-secondary mb-3">Global market indices</p>
              <div className="text-xs text-text-secondary">
                <div>Leverage: up to 1:100</div>
                <div>S&P500, NASDAQ100, DAX</div>
              </div>
            </div>

            <div className="bg-bg-primary p-6 rounded-lg border border-border-color text-center">
              <div className="text-4xl mb-3">🥇</div>
              <h4 className="text-xl font-bold mb-2">Commodities</h4>
              <p className="text-sm text-text-secondary mb-3">Precious metals and energy</p>
              <div className="text-xs text-text-secondary">
                <div>Leverage: up to 1:200</div>
                <div>Gold, Silver, Crude Oil</div>
              </div>
            </div>

            <div className="bg-bg-primary p-6 rounded-lg border border-border-color text-center">
              <div className="text-4xl mb-3">₿</div>
              <h4 className="text-xl font-bold mb-2">Crypto</h4>
              <p className="text-sm text-text-secondary mb-3">Major cryptocurrencies</p>
              <div className="text-xs text-text-secondary">
                <div>Leverage: up to 1:10</div>
                <div>BTC, ETH</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h3 className="text-4xl font-bold text-center mb-4">Professional Trading Features</h3>
        <p className="text-center text-text-secondary mb-12 max-w-2xl mx-auto">
          Everything you need to learn trading in a risk-free environment
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-bg-secondary p-8 rounded-lg border border-border-color">
            <div className="w-12 h-12 bg-brand/20 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-brand"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h4 className="text-xl font-bold mb-3">Real-Time Market Data</h4>
            <p className="text-text-secondary">
              Live price feeds via Twelve Data API. Experience actual market conditions with
              realistic spreads and slippage simulation.
            </p>
          </div>

          <div className="bg-bg-secondary p-8 rounded-lg border border-border-color">
            <div className="w-12 h-12 bg-brand/20 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-brand"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h4 className="text-xl font-bold mb-3">Virtual Funds</h4>
            <p className="text-text-secondary">
              Start with virtual money approved by admins. Practice risk management, position
              sizing, and margin calculations without financial risk.
            </p>
          </div>

          <div className="bg-bg-secondary p-8 rounded-lg border border-border-color">
            <div className="w-12 h-12 bg-brand/20 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-brand"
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
            <h4 className="text-xl font-bold mb-3">TradingView Charts</h4>
            <p className="text-text-secondary">
              Professional charting with TradingView Lightweight Charts. Multiple timeframes,
              candlestick patterns, and technical analysis tools.
            </p>
          </div>

          <div className="bg-bg-secondary p-8 rounded-lg border border-border-color">
            <div className="w-12 h-12 bg-brand/20 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-brand"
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
            <h4 className="text-xl font-bold mb-3">Advanced Order Types</h4>
            <p className="text-text-secondary">
              Market, limit, and stop orders. Set stop-loss and take-profit levels. Experience
              realistic order execution with slippage.
            </p>
          </div>

          <div className="bg-bg-secondary p-8 rounded-lg border border-border-color">
            <div className="w-12 h-12 bg-brand/20 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-brand"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <h4 className="text-xl font-bold mb-3">Risk Management</h4>
            <p className="text-text-secondary">
              Margin level monitoring, margin calls at 100%, automatic stop-out at 50%. Learn proper
              risk management before trading real money.
            </p>
          </div>

          <div className="bg-bg-secondary p-8 rounded-lg border border-border-color">
            <div className="w-12 h-12 bg-brand/20 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-brand"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                />
              </svg>
            </div>
            <h4 className="text-xl font-bold mb-3">IC Markets Interface</h4>
            <p className="text-text-secondary">
              Professional 4-panel layout inspired by IC Markets. Asset tree, market watch, trading
              panel, and portfolio footer for complete market overview.
            </p>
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
      <footer className="bg-bg-tertiary border-t border-border-color py-8">
        <div className="container mx-auto px-4 text-center text-text-secondary text-sm">
          <p>&copy; 2025 {APP_NAME}. All rights reserved.</p>
          <p className="mt-2">Paper trading platform for educational purposes only.</p>
        </div>
      </footer>
    </div>
  );
}
