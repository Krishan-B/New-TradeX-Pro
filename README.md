# TradeX Pro - Multi-Asset CFD Paper Trading Platform

An IC Markets-inspired paper trading platform for practicing CFD trading across **Forex, Stocks, Indices, Commodities, and Crypto** using virtual funds with **zero financial risk**.

## Features

### Trading
- **Multi-Asset Support:** Trade 17 symbols across 5 asset classes
- **Real-Time Market Data:** Live prices via Twelve Data API
- **Flexible Leverage:** From 1:1 to 1:500 depending on asset class
- **Order Types:** Market, Limit, and Stop orders
- **Risk Management:** Stop Loss and Take Profit on every trade
- **Realistic Slippage:** Simulated slippage for educational value

### Platform
- **IC Markets-Inspired UI:** Professional dark-themed 4-panel layout
- **TradingView Charts:** Interactive candlestick charts with multiple timeframes
- **Real-Time P&L:** Live profit/loss tracking on all positions
- **Margin Management:** Automatic margin call warnings and stop-out protection
- **Virtual Funds:** Practice with virtual money provided by admins

### User Management
- **Multi-Step Registration:** Comprehensive onboarding with KYC
- **KYC Verification:** Upload proof of identity and address
- **Admin Panel:** Review KYC applications and manage user balances

## Tech Stack

- **Frontend:** React 18 + Vite + TypeScript
- **UI Library:** Mantine 7 (dark theme) + Tailwind CSS
- **State Management:** Zustand
- **Charts:** TradingView Lightweight Charts
- **Backend:** Supabase (Auth, PostgreSQL, Storage, Realtime)
- **Market Data:** Twelve Data API (WebSocket + REST)
- **Deployment:** Vercel (frontend), Supabase (backend)

## Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier works)
- Twelve Data API key (free tier works)
- Google OAuth credentials (optional, for social login)

## Installation

### 1. Clone the Repository

```bash
cd tradex-pro
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **Project Settings → API** and copy:
   - Project URL
   - Anon/Public key

3. Run the database migrations:
   - Open **SQL Editor** in Supabase dashboard
   - Execute `supabase/migrations/001_initial_schema.sql`
   - Execute `supabase/migrations/002_rls_policies.sql`
   - Execute `supabase/migrations/003_storage_setup.sql`

4. Enable Authentication Providers:
   - Go to **Authentication → Providers**
   - Enable **Email** provider
   - (Optional) Enable **Google OAuth** provider

### 4. Get Twelve Data API Key

1. Sign up at [twelvedata.com](https://twelvedata.com)
2. Navigate to **API Dashboard**
3. Copy your API key

### 5. Configure Environment Variables

Create `.env.local` in the project root:

```bash
# Supabase
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here

# Twelve Data API
VITE_TWELVE_DATA_API_KEY=your-api-key-here

# Google OAuth (optional)
VITE_GOOGLE_CLIENT_ID=your-google-client-id-here

# Application Settings
VITE_APP_NAME=TradeX Pro
VITE_DEFAULT_BALANCE=50000
```

### 6. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Symbols

### Forex (5)
- EURUSD, GBPUSD, USDJPY, AUDUSD, USDTRY

### Stocks (5)
- AAPL, TSLA, MSFT, GOOGL, AMZN

### Indices (3)
- SPX (S&P 500), NASDAQ, DAX

### Commodities (3)
- XAUUSD (Gold), XAGUSD (Silver), USOIL (WTI Crude)

### Crypto (2)
- BTCUSD, ETHUSD

## Trading Mechanics

### Leverage by Asset Class

| Asset Class | Max Leverage |
|-------------|--------------|
| Forex (major) | 1:500 |
| Forex (exotic) | 1:200 |
| Stocks | 1:20 |
| Indices | 1:100 |
| Commodities | 1:200 |
| Crypto | 1:10 |

### Margin Management

- **Margin Call:** Warning at 100% margin level
- **Stop-Out:** Automatic position closure at 50% margin level

## Legal Disclaimer

**TradeX Pro is a simulation platform for educational purposes only.**

- No real money is involved
- Not affiliated with IC Markets or any financial institution
- Virtual trading does not guarantee real-world results

---

Built with React, Supabase, and TradingView Charts