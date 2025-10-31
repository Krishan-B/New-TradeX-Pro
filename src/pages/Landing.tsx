import { Link } from 'react-router-dom'
import { APP_NAME, APP_DESCRIPTION, LEGAL_DISCLAIMER } from '../config/constants'

export default function Landing() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-brand">{APP_NAME}</h1>
          <p className="text-xl text-text-secondary mb-8">{APP_DESCRIPTION}</p>

          <div className="flex justify-center gap-4">
            <Link
              to="/register"
              className="bg-brand hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold text-lg transition"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="bg-bg-secondary hover:bg-bg-tertiary text-text-primary px-8 py-3 rounded-lg font-semibold text-lg transition border border-border-color"
            >
              Login
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-bg-secondary p-6 rounded-lg border border-border-color">
            <h3 className="text-xl font-bold mb-3">📊 Multi-Asset Trading</h3>
            <p className="text-text-secondary">
              Trade Forex, Stocks, Indices, Commodities, and Crypto with realistic market conditions
            </p>
          </div>

          <div className="bg-bg-secondary p-6 rounded-lg border border-border-color">
            <h3 className="text-xl font-bold mb-3">💰 Virtual Funds</h3>
            <p className="text-text-secondary">
              Practice with virtual money. No risk, real learning experience
            </p>
          </div>

          <div className="bg-bg-secondary p-6 rounded-lg border border-border-color">
            <h3 className="text-xl font-bold mb-3">📈 Real-Time Data</h3>
            <p className="text-text-secondary">
              Live market prices and professional trading tools
            </p>
          </div>
        </div>

        <div className="mt-16 p-4 bg-warning/10 border border-warning rounded-lg">
          <p className="text-sm text-text-secondary text-center">
            ⚠️ {LEGAL_DISCLAIMER}
          </p>
        </div>
      </div>
    </div>
  )
}
