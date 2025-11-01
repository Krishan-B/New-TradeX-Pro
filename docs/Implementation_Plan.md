# TradeX Pro - Implementation Plan

## Overview

Building an IC Markets-inspired CFD paper trading platform from scratch with React + Vite frontend, Supabase backend, real-time market data via Twelve Data API, and TradingView charts. Supports multi-asset trading (Forex, Stocks, Indices, Commodities, Crypto) with virtual funds, KYC verification, and admin-controlled balance allocation.

**Repository:** tradex-pro (greenfield - starting fresh)

**Tech Stack Foundation:**

- Frontend: React + Vite + Tailwind CSS + Mantine (dark theme)
- Charts: TradingView Lightweight Charts
- State Management: Zustand
- Backend: Supabase (Auth, PostgreSQL, Storage, Realtime)
- Market Data: Twelve Data API (WebSocket + REST)
- Deployment: Vercel (frontend), Supabase (backend)
- Donations: NowPayments.io integration

## Current State

Repository has initial commit only (.gitignore, empty README). No code exists. Building entire platform from ground up.

---

## Project Foundation

### Language & Type Safety

**TypeScript** with strict mode enabled for type safety across trading calculations, margin requirements, and P&L computations.

**TypeScript Configuration (tsconfig.json):**

- strict: true
- strictNullChecks: true
- noImplicitAny: true
- esModuleInterop: true
- skipLibCheck: true
- Target: ES2020
- Module: ESNext
- JSX: react-jsx

### Project Structure

```
tradex-pro/
├── src/
│   ├── components/          # React components
│   │   ├── auth/           # Login, Register, KYC forms
│   │   ├── trading/        # Market Watch, Trading Panel, Order Entry
│   │   ├── charts/         # TradingView chart integration
│   │   ├── admin/          # Admin dashboard components
│   │   └── shared/         # Reusable UI components (buttons, inputs, modals)
│   ├── pages/              # Route pages
│   │   ├── Landing.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Admin.tsx
│   │   └── KYC.tsx
│   ├── store/              # Zustand stores
│   │   ├── authStore.ts
│   │   ├── tradingStore.ts
│   │   ├── portfolioStore.ts
│   │   └── marketDataStore.ts
│   ├── services/           # API integration layer
│   │   ├── supabase.ts
│   │   ├── marketData.ts
│   │   ├── tradingEngine.ts
│   │   └── kyc.ts
│   ├── utils/              # Helper functions
│   │   ├── calculations.ts  # Margin, P&L, leverage calculations
│   │   ├── formatting.ts    # Number formatting, currency display
│   │   └── validation.ts    # Form validation
│   ├── types/              # TypeScript type definitions
│   │   ├── trading.ts
│   │   ├── user.ts
│   │   ├── market.ts
│   │   └── admin.ts
│   ├── hooks/              # Custom React hooks
│   │   ├── useMarketData.ts
│   │   ├── useTradingPanel.ts
│   │   └── useAuth.ts
│   ├── config/             # Configuration files
│   │   ├── assets.ts       # Symbol definitions, leverage rules
│   │   └── constants.ts    # App-wide constants
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── supabase/
│   └── migrations/         # Database migration files
├── public/
├── .env.example
├── .env.local              # Local environment variables (gitignored)
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

### Core Dependencies (package.json)

**Production Dependencies:**

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^6.21.0",
  "@mantine/core": "^7.4.0",
  "@mantine/hooks": "^7.4.0",
  "@mantine/form": "^7.4.0",
  "@mantine/notifications": "^7.4.0",
  "@supabase/supabase-js": "^2.39.0",
  "zustand": "^4.4.7",
  "lightweight-charts": "^4.1.1",
  "axios": "^1.6.5",
  "date-fns": "^3.0.6",
  "zod": "^3.22.4"
}
```

**Dev Dependencies:**

```json
{
  "@types/react": "^18.2.48",
  "@types/react-dom": "^18.2.18",
  "@vitejs/plugin-react": "^4.2.1",
  "vite": "^5.0.11",
  "typescript": "^5.3.3",
  "tailwindcss": "^3.4.1",
  "postcss": "^8.4.33",
  "autoprefixer": "^10.4.16",
  "eslint": "^8.56.0",
  "@typescript-eslint/eslint-plugin": "^6.19.0",
  "@typescript-eslint/parser": "^6.19.0"
}
```

---

## Architecture Decisions

### Authentication Strategy

**Multi-method authentication:**

- Email/password registration with multi-step onboarding (personal info → financial info → experience → KYC)
- Google OAuth for quick login (post-registration convenience)
- Primary identifier: Email address (must match across auth methods and KYC documents)

**Registration Flow:**

1. User creates account (email/password)
2. Completes multi-step form (personal → financial → experience)
3. Uploads KYC documents (POI + POA)
4. Waits for admin approval
5. Can then link Google OAuth for faster future logins

**Supabase Auth Configuration:**

- Providers: Email (primary) + Google OAuth (optional convenience)
- Email confirmation required before accessing app
- Password requirements: Min 8 chars, must include number and special character

**Admin Model:**

- Separate `admins` table (not mixed with regular users)
- Admin accounts created manually via database or separate admin registration endpoint
- Admins cannot have trading accounts (clear role separation)

---

## Database Schema (Supabase PostgreSQL)

### Table: users

**Purpose:** Store regular trader accounts with onboarding data

```sql
users:
  - id: uuid (primary key, references auth.users)
  - email: text (unique, not null)
  - full_name: text
  - phone: text
  - country: text
  - date_of_birth: date
  - address_line1: text
  - address_line2: text
  - city: text
  - postal_code: text
  - trading_experience: text (none/beginner/intermediate/advanced)
  - annual_income: text (enum: <25k, 25k-50k, 50k-100k, 100k+)
  - net_worth: text (enum: <50k, 50k-250k, 250k-1M, 1M+)
  - employment_status: text (employed/self-employed/retired/student/unemployed)
  - kyc_status: text (pending/approved/rejected) - default 'pending'
  - kyc_submitted_at: timestamp
  - kyc_reviewed_at: timestamp
  - kyc_reviewed_by: uuid (references admins.id)
  - kyc_rejection_reason: text (nullable)
  - account_status: text (active/suspended/closed) - default 'active'
  - created_at: timestamp (default now())
  - updated_at: timestamp (default now())
```

### Table: admins

**Purpose:** Separate admin accounts for KYC review and balance management

```sql
admins:
  - id: uuid (primary key, references auth.users)
  - email: text (unique, not null)
  - full_name: text
  - role: text (admin/super_admin) - for future permissions expansion
  - created_at: timestamp (default now())
```

### Table: kyc_documents

**Purpose:** Store uploaded KYC files (POI + POA)

```sql
kyc_documents:
  - id: uuid (primary key)
  - user_id: uuid (references users.id, not null)
  - document_type: text (proof_of_identity/proof_of_address)
  - file_name: text
  - file_path: text (Supabase Storage path)
  - file_size: integer (bytes)
  - mime_type: text
  - uploaded_at: timestamp (default now())
```

### Table: wallets

**Purpose:** Virtual balance tracking per user

```sql
wallets:
  - id: uuid (primary key)
  - user_id: uuid (references users.id, unique, not null)
  - balance: numeric(15,2) (default 0.00)
  - equity: numeric(15,2) (balance + floating P&L)
  - margin_used: numeric(15,2) (default 0.00)
  - margin_free: numeric(15,2) (equity - margin_used)
  - margin_level: numeric(10,2) (equity / margin_used * 100, nullable if no positions)
  - currency: text (default 'USD')
  - created_at: timestamp (default now())
  - updated_at: timestamp (default now())
```

### Table: positions

**Purpose:** Track open trading positions with real-time P&L

```sql
positions:
  - id: uuid (primary key)
  - user_id: uuid (references users.id, not null)
  - symbol: text (e.g., 'EURUSD', 'AAPL', 'BTCUSD')
  - asset_class: text (forex/stocks/indices/commodities/crypto)
  - side: text (buy/sell)
  - volume: numeric(10,2) (in lots)
  - entry_price: numeric(15,5)
  - current_price: numeric(15,5) (updated real-time)
  - stop_loss: numeric(15,5) (nullable)
  - take_profit: numeric(15,5) (nullable)
  - leverage: integer (e.g., 500 for 1:500)
  - margin_required: numeric(15,2)
  - profit_loss: numeric(15,2) (calculated field, can be negative)
  - swap_fee: numeric(15,2) (overnight holding fee, default 0.00)
  - commission: numeric(15,2) (default 0.00)
  - opened_at: timestamp (default now())
  - updated_at: timestamp (default now())
```

### Table: orders

**Purpose:** Store all order history (executed, pending, cancelled)

```sql
orders:
  - id: uuid (primary key)
  - user_id: uuid (references users.id, not null)
  - symbol: text
  - asset_class: text
  - order_type: text (market/limit/stop/stop_limit)
  - side: text (buy/sell)
  - volume: numeric(10,2)
  - requested_price: numeric(15,5) (nullable for market orders)
  - executed_price: numeric(15,5) (nullable until filled)
  - stop_loss: numeric(15,5) (nullable)
  - take_profit: numeric(15,5) (nullable)
  - leverage: integer
  - status: text (pending/executed/cancelled/rejected)
  - rejection_reason: text (nullable)
  - position_id: uuid (references positions.id, nullable - set on execution)
  - created_at: timestamp (default now())
  - executed_at: timestamp (nullable)
```

### Table: transactions

**Purpose:** Audit trail of all balance changes

```sql
transactions:
  - id: uuid (primary key)
  - user_id: uuid (references users.id, not null)
  - type: text (admin_credit/admin_debit/trade_profit/trade_loss/commission/swap_fee)
  - amount: numeric(15,2) (positive or negative)
  - balance_before: numeric(15,2)
  - balance_after: numeric(15,2)
  - reference_id: uuid (nullable - links to position/order)
  - admin_note: text (nullable - for manual adjustments)
  - created_at: timestamp (default now())
  - created_by: uuid (nullable - references admins.id for manual transactions)
```

### Storage Buckets

**Supabase Storage configuration:**

- Bucket name: `kyc-documents`
- Private bucket (requires authentication)
- Path structure: `{user_id}/{document_type}/{filename}`
- Max file size: 10 MB per document
- Allowed MIME types: image/jpeg, image/png, application/pdf
- RLS policies: Users can only upload/view their own documents; admins can view all

---

## Trading Engine Specifications

### Order Execution Model

**Realistic slippage simulation** for educational value

**Slippage Rules:**

- **Market Orders:**
- Forex: 0-2 pips slippage (randomized)
- Stocks: 0.01-0.05% slippage
- Crypto: 0.05-0.15% slippage (higher volatility)
- Indices: 0.5-2 points slippage
- Commodities: 0.02-0.08% slippage
- **Limit Orders:**
- Fill at exact limit price or better (no slippage)
- Only execute when market price reaches limit
- **Stop Orders:**
- Convert to market order when stop price hit
- Apply market order slippage rules
- Slippage always in unfavorable direction (buy stops slip up, sell stops slip down)

**Execution Speed:**

- Market orders execute within 100-500ms (simulated network + processing delay)
- Limit/Stop orders remain pending until price condition met
- Display "Order Executing..." state during delay for realism

**Order Rejection Scenarios:**

- Insufficient margin (margin_required > margin_free)
- Invalid symbol
- Volume below minimum (0.01 lots)
- Volume above maximum (configurable per asset, default 100 lots)
- Market closed (24/5 for forex/crypto, specific hours for stocks/indices)

### Margin and Risk Management

**Margin Level Calculation:**

```
Margin Level = (Equity / Margin Used) × 100
```

**Risk Thresholds (IC Markets standard):**

- **Margin Call:** 100%
- Warning notification appears in UI (red banner at top)
- Email notification sent to user
- User cannot open new positions
- Existing positions remain open
- User must close positions or wait for price to move favorably
- **Stop-Out:** 50%
- Automatic position closure triggered
- Positions closed starting with largest losing position first
- Continues closing positions until margin level returns above 50%
- User receives notification: "Stop-out triggered - positions automatically closed"
- Transaction logged with type 'stop_out'

**Margin Calculation per Asset Class:**

- **Forex:** `(Volume in lots × Contract Size × Entry Price) / Leverage`
- Contract size: 100,000 units for standard lot
- Example: 1 lot EURUSD at 1.1000 with 1:500 leverage = (1 × 100,000 × 1.1000) / 500 = $220 margin
- **Stocks:** `(Volume × Entry Price) / Leverage`
- Example: 10 shares AAPL at $150 with 1:20 leverage = (10 × 150) / 20 = $75 margin
- **Crypto:** `(Volume × Entry Price) / Leverage`
- Example: 0.5 BTC at $40,000 with 1:10 leverage = (0.5 × 40,000) / 10 = $2,000 margin
- **Indices:** `(Volume × Point Value × Entry Price) / Leverage`
- Example: 1 lot S&P500 at 4,500 with point value $1 and 1:100 leverage = (1 × 1 × 4,500) / 100 = $45 margin
- **Commodities:** `(Volume × Contract Size × Entry Price) / Leverage`
- Example: 1 lot Gold at $2,000/oz with contract size 100oz and 1:200 leverage = (1 × 100 × 2,000) / 200 = $1,000 margin

**P&L Calculation:**

- **Buy Position:** `(Current Price - Entry Price) × Volume × Contract Size - Commission - Swap`
- **Sell Position:** `(Entry Price - Current Price) × Volume × Contract Size - Commission - Swap`

**Real-time Updates:**

- `current_price` in positions table updated every 1-2 seconds from market data feed
- `profit_loss` recalculated on each price update
- `equity` in wallets table = balance + sum of all position P&Ls
- `margin_free` = equity - margin_used
- `margin_level` = (equity / margin_used) × 100 (if margin_used > 0)

**Automated Position Closure (Stop-Out):**

- Background job runs every 5 seconds checking all users' margin levels
- If margin_level ≤ 50%, trigger stop-out:

1. Fetch all user's open positions ordered by profit_loss ASC (most losing first)
2. Close positions one by one until margin_level > 50%
3. For each closed position:

   - Mark position as closed
   - Create transaction record (type: stop_out)
   - Update wallet balance
   - Send notification to user

### Leverage Rules by Asset Class

**Fixed leverage limits per asset (matching global broker standards):**

| Asset Class                | Min Leverage | Max Leverage | Default |
| -------------------------- | ------------ | ------------ | ------- |
| Forex (major pairs)        | 1:1          | 1:500        | 1:500   |
| Forex (exotic pairs)       | 1:1          | 1:200        | 1:200   |
| Stocks                     | 1:1          | 1:20         | 1:20    |
| Indices                    | 1:1          | 1:100        | 1:100   |
| Commodities (Gold, Silver) | 1:1          | 1:200        | 1:200   |
| Commodities (Oil)          | 1:1          | 1:100        | 1:100   |
| Crypto                     | 1:1          | 1:10         | 1:10    |

**Implementation:**

- Leverage selector in trading panel shows only valid options for selected symbol
- Configuration stored in `src/config/assets.ts` with symbol definitions
- Example structure:

```typescript
{
  symbol: "EURUSD",
  name: "Euro vs US Dollar",
  assetClass: "forex",
  contractSize: 100000,
  minVolume: 0.01,
  maxVolume: 100,
  leverageOptions: [1, 30, 50, 100, 200, 500],
  defaultLeverage: 500,
  pipSize: 0.0001,
  tradingHours: "24/5"
}
```

---

## UI/UX Specifications (IC Markets-Inspired)

### Dashboard Layout

**4-panel layout with fixed sizing and collapse functionality**

**Overall Structure:**

```
┌─────────────────────────────────────────────────────────────┐
│ Header (60px height)                                        │
├────────┬──────────────────────────────────┬─────────────────┤
│        │ Market Watch (200px height)      │                 │
│ Asset  ├──────────────────────────────────┤   Trading       │
│ Tree   │                                  │   Panel         │
│ (250px │        Chart Panel               │   (300px        │
│ width) │        (flexible height)         │   width)        │
│        │                                  │                 │
├────────┴──────────────────────────────────┴─────────────────┤
│ Portfolio Footer (80px height)                              │
└─────────────────────────────────────────────────────────────┘
```

**Panel Dimensions:**

- **Left Sidebar (Asset Tree):** 250px width, collapsible to 0px
- **Market Watch:** Full center width, 200px height, collapsible to header bar only (30px)
- **Chart Panel:** Fills remaining center space
- **Right Sidebar (Trading Panel):** 300px width, collapsible to 0px
- **Portfolio Footer:** Full width, 80px height, always visible

**Collapse Behavior:**

- Each panel has collapse button (◀ ▶ ▲ ▼) in panel header
- Collapsed panels hide content but keep header visible (30px)
- Click header or expand button to restore panel
- Collapse state persists in localStorage
- Keyboard shortcut: Ctrl+1/2/3 to toggle left/right/top panels

### Color Scheme (Dark Theme)

**Base Colors:**

- Background primary: `#0f0f0f` (main panels)
- Background secondary: `#1a1a1a` (inputs, cards)
- Background tertiary: `#0a0a0a` (header, footer)
- Border color: `#333333`
- Text primary: `#e0e0e0`
- Text secondary: `#999999`
- Text muted: `#666666`

**Accent Colors:**

- Primary (brand): `#4a9eff` (links, focus states)
- Success/Buy: `#26a69a` (teal)
- Danger/Sell: `#ef5350` (red)
- Warning: `#ffa726` (orange)
- Info: `#42a5f5` (blue)

**Price Colors:**

- Price up: `#26a69a` (green)
- Price down: `#ef5350` (red)
- Price neutral: `#999999`

### Component Specifications

#### Header (Top Bar)

**Location:** src/components/layout/Header.tsx

**Content:**

- Left: Logo "TradeX Pro" (20px font, brand color #4a9eff)
- Right: User email, KYC status badge, notification bell icon, settings icon, logout button
- Background: #0a0a0a
- Height: 60px
- Border bottom: 2px solid #333

**KYC Status Badge:**

- Pending: Orange badge "KYC Pending"
- Approved: Green badge "KYC Approved"
- Rejected: Red badge "KYC Rejected"

#### Left Sidebar - Asset Tree

**Location:** src/components/trading/AssetTree.tsx

**Structure:**

- Collapsible categories for each asset class
- Category headers with icons: 📊 Forex, 📈 Stocks, 📉 Indices, 🥇 Commodities, ₿ Crypto
- Clicking symbol loads chart and populates trading panel
- Selected symbol highlighted with blue left border (#4a9eff)
- Search input at top to filter symbols

**Asset Item Display:**

```
EURUSD
1.08455 (+0.15%)
```

- Symbol name (bold)
- Current price and % change below (colored based on direction)

#### Market Watch Panel

**Location:** src/components/trading/MarketWatch.tsx

**Table Columns:**

- Symbol (bold, clickable)
- Bid price (colored)
- Ask price (colored)
- Spread (in pips/points)
- % Change (colored)
- Actions (+ to add to watchlist, ✖ to remove)

**Features:**

- Real-time price updates (flash animation on change)
- Sort by any column (click header)
- Right-click symbol for quick trade menu
- Drag symbols to reorder
- Default symbols: Top 10 most popular (EURUSD, GBPUSD, USDJPY, BTCUSD, ETHUSD, AAPL, TSLA, S&P500, Gold, Oil)

#### Chart Panel

**Location:** src/components/charts/TradingChart.tsx

**Integration:**

- Use TradingView Lightweight Charts library
- Chart types: Line, Area, Candlestick, Bar
- Timeframes: 1M, 5M, 15M, 30M, 1H, 4H, 1D, 1W
- Toolbar above chart with timeframe selector and chart type buttons
- Display symbol name and current price in top-left corner
- Crosshair with price/time tooltip
- Dark theme matching app colors

**Features:**

- Zoom: Mouse wheel or pinch gesture
- Pan: Click and drag
- Draw TP/SL lines directly on chart (drag to adjust)
- Show open positions as markers on chart

#### Right Sidebar - Trading Panel

**Location:** src/components/trading/TradingPanel.tsx

**Form Fields (top to bottom):**

1. **Symbol** (readonly, shows selected symbol)
2. **Order Type** (dropdown: Market, Limit, Stop)
3. **Volume** (number input, min 0.01, step 0.01, suffix "lots")
4. **Leverage** (dropdown, options based on asset class)
5. **Price** (only shown for Limit/Stop orders)
6. **Stop Loss** (optional, number input with pip/point distance calculator)
7. **Take Profit** (optional, number input with pip/point distance calculator)

**Calculated Display (above buttons):**

```
Margin Required: $220.00
Potential Risk: $50.00 (if SL hit)
Risk/Reward Ratio: 1:2
```

**Action Buttons:**

- Grid layout: BUY (left, green #26a69a) | SELL (right, red #ef5350)
- Full width, 48px height
- Bold text, uppercase
- Hover effect: Brightness increase
- Disabled state if insufficient margin (gray #666, cursor not-allowed)

**Below Trading Form:**

- Tab navigation: "Open Positions" | "Pending Orders" | "Order History"
- List of positions/orders with mini details
- Click to modify/close position
- Show P&L in real-time (colored)

#### Portfolio Footer

**Location:** src/components/trading/PortfolioFooter.tsx

**Display Items (left to right):**

1. **Balance:** $50,000.00
2. **Equity:** $50,245.50 (balance + floating P&L)
3. **Margin Used:** $2,420.00
4. **Free Margin:** $47,825.50
5. **Margin Level:** 2,076% (green if >100%, orange if 50-100%, red if <50%)
6. **Floating P&L:** +$245.50 (green if positive, red if negative)

**Styling:**

- Each item: Label (10px font, gray) above Value (16px font, bold, white)
- Items spaced evenly across footer width
- Background: #0a0a0a
- Border top: 2px solid #333

**Margin Call Warning:**

- If margin level ≤ 100%, show red banner above footer:
- "⚠️ MARGIN CALL - Your margin level is below 100%. Close positions or add funds to avoid stop-out."
- Background: #ef5350, white text, 40px height
- Pulsing animation to grab attention

---

## Pages and Routing

### Route Structure

**React Router configuration in src/App.tsx:**

| Route        | Component     | Auth Required | Description                                                |
| ------------ | ------------- | ------------- | ---------------------------------------------------------- |
| `/`          | Landing.tsx   | No            | Marketing page with feature overview, "Get Started" CTA    |
| `/register`  | Register.tsx  | No            | Multi-step registration form                               |
| `/login`     | Login.tsx     | No            | Email/password or Google OAuth login                       |
| `/dashboard` | Dashboard.tsx | Yes           | Main trading interface (4-panel layout)                    |
| `/kyc`       | KYC.tsx       | Yes           | KYC document upload (only shown if kyc_status = 'pending') |
| `/admin`     | Admin.tsx     | Admin only    | Admin panel for KYC review and balance management          |
| `/positions` | Positions.tsx | Yes           | Full-page view of all positions with detailed stats        |
| `/history`   | History.tsx   | Yes           | Complete order and transaction history                     |
| `/settings`  | Settings.tsx  | Yes           | User profile, password change, notification preferences    |

**Protected Route Logic:**

- Check if user authenticated via Supabase auth
- If not authenticated → redirect to `/login`
- If authenticated but kyc_status = 'pending' and not on `/kyc` → redirect to `/kyc`
- If authenticated but kyc_status = 'rejected' → show rejection message, link to support
- Admin routes check if user.id exists in admins table

---

## User Registration & KYC Workflow

### Registration Page (/register)

**Location:** src/pages/Register.tsx

**Multi-step form - must complete in one session (no save/resume):**

#### Step 1: Account Creation

**Fields:**

- Email (required, validated format, check uniqueness)
- Password (required, min 8 chars, must include number and special char)
- Confirm Password (must match password)
- Checkbox: "I agree to Terms of Service and Privacy Policy" (required)

**Validation:**

- Email uniqueness checked against Supabase auth.users
- Password strength indicator (weak/medium/strong)
- Show validation errors inline below each field
- "Next" button disabled until all valid

**On Submit:**

- Create Supabase auth user (triggers confirmation email)
- Store email in session storage temporarily
- Progress to Step 2

#### Step 2: Personal Information

**Fields:**

- Full Name (required, min 2 chars, max 100 chars)
- Phone Number (required, international format validation)
- Date of Birth (required, must be 18+ years old)
- Country (required, dropdown with all countries)
- Address Line 1 (required)
- Address Line 2 (optional)
- City (required)
- Postal Code (required)

**Validation:**

- Age verification: Calculate from date_of_birth, reject if < 18 years old
- Phone format: Use libphonenumber-js for validation
- All required fields must be filled
- "Back" button to return to Step 1 (doesn't lose data, stored in form state)
- "Next" button disabled until all valid

**On Submit:**

- Store data in component state (not yet saved to database)
- Progress to Step 3

#### Step 3: Trading Experience & Financial Information

**Purpose:** Understand user's background (educational, not regulatory)

**Trading Experience Section:**

- Trading Experience Level (required, radio buttons):
- None - "I'm completely new to trading"
- Beginner - "Less than 1 year of experience"
- Intermediate - "1-3 years of experience"
- Advanced - "3+ years of experience"

**Financial Information Section:**

- Employment Status (required, dropdown):
- Employed
- Self-employed
- Retired
- Student
- Unemployed
- Annual Income (required, dropdown):
- Less than $25,000
- $25,000 - $50,000
- $50,000 - $100,000
- $100,000+
- Net Worth (required, dropdown):
- Less than $50,000
- $50,000 - $250,000
- $250,000 - $1,000,000
- $1,000,000+

**Validation:**

- All fields required
- "Back" button to return to Step 2
- "Next" button disabled until all fields selected

**On Submit:**

- Store data in component state
- Progress to Step 4

#### Step 4: KYC Document Upload

**Purpose:** Upload Proof of Identity and Proof of Address

**Document Requirements Display:**
Show clear requirements box:

```
Required Documents:
1. Proof of Identity (POI)
   - Valid Passport, Driver's License, or National ID Card
   - Must show full name, photo, and expiration date
   - Must not be expired

2. Proof of Address (POA)
   - Utility bill, bank statement, or government letter
   - Issued within last 3 months
   - Must show your name and address matching registration
```

**Upload Fields:**

1. **Proof of Identity:**

- File input (drag-and-drop or click to browse)
- Accepted formats: JPG, PNG, PDF
- Max size: 10 MB
- Preview after upload
- "Remove" button to clear and re-upload

2. **Proof of Address:**

- Same specs as POI
- Separate file input

**Validation:**

- Both documents required
- File size validation (max 10 MB each)
- MIME type validation (image/jpeg, image/png, application/pdf)
- Show file name, size, and thumbnail preview
- "Back" button to return to Step 3
- "Submit Application" button disabled until both files uploaded

**On Submit (Final):**

1. Show loading spinner: "Submitting your application..."
2. Upload POI to Supabase Storage: `kyc-documents/{user_id}/proof_of_identity/{filename}`
3. Upload POA to Supabase Storage: `kyc-documents/{user_id}/proof_of_address/{filename}`
4. Create record in `kyc_documents` table for each file
5. Insert full user profile into `users` table with all data from Steps 2-3
6. Set `kyc_status` = 'pending', `kyc_submitted_at` = now()
7. Create wallet record with balance = 0
8. Trigger Supabase email confirmation (if not already sent)
9. Redirect to `/kyc-submitted` success page

**Error Handling:**

- If Supabase Storage upload fails: Show error "Failed to upload documents. Please try again."
- If database insert fails: Show error "Registration failed. Please contact support."
- Keep form data in state so user doesn't lose progress
- Allow retry without re-entering data

#### Step 5: Success Page (/kyc-submitted)

**Content:**

```
✓ Application Submitted Successfully!

Thank you for registering with TradeX Pro.

Your KYC documents are under review. This typically takes 1-2 business days.

You'll receive an email notification once your account is approved.

What happens next:
1. We'll verify your identity documents
2. Once approved, you'll receive virtual funds to start trading
3. You can then access the full trading platform

[Go to Dashboard] button (redirects to /dashboard but shows pending status)
```

### KYC Pending State (/kyc or /dashboard when pending)

**When user logs in with kyc_status = 'pending':**

**Show waiting screen:**

```
⏳ KYC Review In Progress

Your account is under review.

Submitted: January 15, 2025 at 10:30 AM
Status: Pending Admin Approval

We'll notify you via email once approved.
Expected review time: 1-2 business days

[Logout]
```

**No access to trading features until approved.**

### KYC Approval Flow (Admin Side)

**Admin reviews and approves in /admin panel**

- Once approved, user receives email: "Your TradeX Pro account has been approved!"
- User can log in and access full trading dashboard
- Admin assigns initial virtual balance (default $50,000)

### KYC Rejection Flow

**If admin rejects:**

- User receives email: "Your KYC application was not approved. Reason: [rejection\_reason]"
- User logs in and sees rejection message with reason
- Option to "Resubmit Documents" → goes back to Step 4 of registration

---

## Market Data Integration (Twelve Data API)

### API Configuration

**Twelve Data plan:** Core ($69/month)

- 800 API credits per day
- WebSocket support for real-time data
- 100+ symbols coverage across all 5 asset classes

**Environment Variables (.env.local):**

```
VITE_TWELVE_DATA_API_KEY=your_api_key_here
VITE_TWELVE_DATA_WS_URL=wss://ws.twelvedata.com/v1/quotes/price
```

### Data Fetching Strategy

#### Initial Symbol List Load

**On app startup (src/services/marketData.ts):**

- Fetch list of available symbols from Twelve Data REST API
- Match with locally configured symbols in `src/config/assets.ts`
- Cache symbol metadata (name, asset class, tick size, contract size)
- Store in marketDataStore (Zustand)

#### Real-Time Price Updates (WebSocket)

**Implementation in src/services/marketData.ts:**

**Connection:**

- Open WebSocket connection on user login
- Subscribe to all symbols in user's watchlist (default: top 10)
- Connection URL: `wss://ws.twelvedata.com/v1/quotes/price?apikey={API_KEY}`

**Subscription Message Format:**

```json
{
  "action": "subscribe",
  "params": {
    "symbols": "EURUSD,GBPUSD,BTCUSD,AAPL,TSLA"
  }
}
```

**Handling Incoming Price Updates:**

```json
{
  "symbol": "EURUSD",
  "price": 1.08455,
  "timestamp": 1704463800
}
```

**On each price update:**

1. Update marketDataStore with new bid/ask prices

- Bid = price (use actual price as bid)
- Ask = price + spread (calculate spread based on asset class)
- Spread calculation:
  - Forex major pairs: 0.00002 (0.2 pips)
  - Stocks: 0.01% of price
  - Crypto: 0.1% of price
  - Indices: 0.5 points
  - Commodities: 0.02% of price

2. Calculate % change from previous day close

- Store previous close in marketDataStore
- % change = ((current_price - prev_close) / prev_close) × 100

3. Update all open positions' current_price in real-time

- Trigger P&L recalculation
- Update equity, margin_free, margin_level in portfolioStore

4. Check pending limit/stop orders

- If limit order price reached → execute order
- If stop order price reached → execute order

**Reconnection Logic:**

- If WebSocket disconnects → attempt reconnect after 5 seconds
- Max 5 retry attempts with exponential backoff
- Show connection status indicator in UI (green dot = connected, red dot = disconnected)

#### Historical Data for Charts (REST API)

**Endpoint:** `https://api.twelvedata.com/time_series`

**Request parameters:**

- symbol: Selected symbol (e.g., "EURUSD")
- interval: Chart timeframe (1min, 5min, 15min, 30min, 1h, 4h, 1day, 1week)
- outputsize: Number of candles (default 300 for initial load)
- apikey: API key from env

**Response format:**

```json
{
  "values": [
    {
      "datetime": "2025-01-15 10:30:00",
      "open": "1.08400",
      "high": "1.08450",
      "low": "1.08390",
      "close": "1.08430",
      "volume": "12345"
    }
  ]
}
```

**Caching Strategy:**

- Cache historical data in marketDataStore
- Refresh every 60 seconds for active timeframe
- When user switches symbol → fetch new data if not in cache
- When user switches timeframe → fetch new data for that interval

**Rate Limiting:**

- Track API credits used per day
- If approaching limit (90% of 800 credits), show warning
- Reduce update frequency to 5 seconds instead of 1-2 seconds
- Prioritize active symbol (currently viewed chart)

---

## Admin Panel (/admin)

### Access Control

**Location:** src/pages/Admin.tsx

**Authentication Check:**

- Verify user is logged in via Supabase auth
- Check if auth user ID exists in `admins` table
- If not admin → redirect to `/dashboard` with error message "Unauthorized access"
- Admin-only navigation link hidden from regular users

### Admin Dashboard Layout

**Header Section:**

- Title: "TradeX Pro - Admin Panel"
- Admin name and role displayed
- Logout button
- Notification badge showing pending KYC count

**Navigation Tabs:**

1. KYC Review (default)
2. User Management
3. Balance Management
4. System Overview

---

### Tab 1: KYC Review

**Purpose:** Review and approve/reject KYC submissions

**Pending Submissions List:**

- Table showing all users with kyc_status = 'pending'
- Columns:
- Full Name
- Email
- Country
- Submitted Date (sortable)
- Days Pending (calculated field)
- Action buttons

**Table Actions:**

- Click row to expand details
- "Review" button opens KYC review modal

#### KYC Review Modal

**User Information Display (read-only):**

- Full Name
- Email
- Phone
- Date of Birth (with age calculated)
- Full Address
- Trading Experience
- Employment Status
- Annual Income
- Net Worth

**Document Viewer:**

- Side-by-side display of POI and POA
- If image (JPG/PNG): Show full-size preview with zoom controls
- If PDF: Embed PDF viewer (use browser native or react-pdf)
- Download button for each document
- Filename and upload timestamp shown

**Review Actions:**

- **Approve Button (green):**
- Click triggers confirmation modal: "Approve this KYC application?"
- On confirm:

  1. Update users table: set kyc_status = 'approved', kyc_reviewed_at = now(), kyc_reviewed_by = admin.id
  2. Send approval email to user
  3. Create wallet record if doesn't exist
  4. Assign default balance (configurable, default $50,000)
  5. Create transaction record (type: 'admin_credit', amount: $50,000)
  6. Show success toast: "KYC approved for [user.email]"
  7. Remove from pending list
  8. Decrement notification badge counter

- **Reject Button (red):**
- Click opens rejection reason form
- Textarea: "Reason for rejection" (required, min 10 chars, max 500 chars)
- Common reasons dropdown for quick selection:
  - "Document quality too poor"
  - "Document expired"
  - "Name mismatch between documents"
  - "Address not clearly visible"
  - "Underage (must be 18+)"
  - "Other (specify below)"
- On submit:

  1. Update users table: set kyc_status = 'rejected', kyc_rejection_reason = reason, kyc_reviewed_at = now(), kyc_reviewed_by = admin.id
  2. Send rejection email to user with reason
  3. Show success toast: "KYC rejected for [user.email]"
  4. Remove from pending list
  5. Decrement notification badge counter

**Notification System:**

- **Email to Admin (on new KYC submission):**
- Subject: "New KYC Submission - [User Name]"
- Body: "A new KYC application has been submitted by [user.email]. Please review in the admin panel."
- Link to admin panel
- **In-App Notification Badge:**
- Red circular badge on admin panel nav link
- Shows count of pending KYC submissions
- Real-time update via Supabase Realtime subscription
- Badge appears in header notification bell icon

---

### Tab 2: User Management

**Purpose:** View all registered users and manage accounts

**User List Table:**

- All users with filters: All | Active | Suspended | Closed
- Search by email or name
- Columns:
- Email
- Full Name
- KYC Status (badge: green=approved, orange=pending, red=rejected)
- Account Status (badge: green=active, gray=suspended, red=closed)
- Registration Date
- Last Login
- Actions

**User Actions:**

- **View Details:** Opens modal with full user info and trading stats
- **Suspend Account:** Sets account_status = 'suspended', user cannot log in
- **Reactivate Account:** Sets account_status = 'active'
- **Close Account:** Soft delete (sets account_status = 'closed')

**User Details Modal:**

- Personal info (read-only)
- Wallet balance, equity, margin used
- Open positions count
- Total trades executed
- Account creation date
- Last login timestamp

---

### Tab 3: Balance Management

**Purpose:** Credit/debit virtual funds to user accounts

**User Selection:**

- Search bar: Find user by email or name
- Autocomplete dropdown with user suggestions
- Once selected, display current wallet info:
- Balance: $50,000.00
- Equity: $50,245.50
- Open Positions: 3
- Margin Used: $2,420.00

**Balance Adjustment Form:**

- **Transaction Type** (radio buttons):
- Credit (add funds)
- Debit (remove funds)
- **Amount** (number input):
- Min: $0.01
- Max: $1,000,000
- Validation: For debit, cannot exceed current balance
- **Note** (textarea):
- Optional admin note explaining reason
- Max 500 chars
- Example: "Initial funding", "Bonus credit", "Adjustment for system error"
- **Submit Button:**
- On click:

  1. Validate amount
  2. Update wallets table: balance = balance ± amount
  3. Create transaction record:

  - type: 'admin_credit' or 'admin_debit'
  - amount: entered amount (positive for credit, negative for debit)
  - balance_before: old balance
  - balance_after: new balance
  - admin_note: entered note
  - created_by: current admin ID

  1. Send email notification to user: "Your TradeX Pro account has been credited $X"
  2. Show success toast: "Balance updated for [user.email]"
  3. Clear form

**Transaction History (below form):**

- Table showing recent manual transactions for selected user
- Columns: Date, Type, Amount, Balance Before, Balance After, Admin, Note
- Last 20 transactions displayed

---

### Tab 4: System Overview

**Purpose:** High-level stats and monitoring

**Metrics Cards (grid layout):**

1. **Total Users**

- Count of all registered users
- Breakdown: Active / Suspended / Closed

2. **KYC Status**

- Pending: 12
- Approved: 45
- Rejected: 3

3. **Total Virtual Capital**

- Sum of all user wallet balances
- Display: $2,450,000.00

4. **Active Positions**

- Count of open positions across all users
- Total volume in lots

5. **Today's Activity**

- New registrations today
- KYC approvals today
- Total orders executed today

**Recent Activity Feed:**

- Live feed of recent events (last 50):
- New user registrations
- KYC submissions
- KYC approvals/rejections
- Large trades (> 10 lots)
- Stop-outs triggered
- Each item shows timestamp, event type, user email
- Auto-refresh every 30 seconds

---

## State Management (Zustand Stores)

### authStore.ts

**Location:** src/store/authStore.ts

**State:**

```typescript
{
  user: User | null,           // Supabase auth user
  profile: UserProfile | null, // From users table
  isAdmin: boolean,
  isLoading: boolean,
  isAuthenticated: boolean
}
```

**Actions:**

- login(email, password): Authenticate with Supabase
- loginWithGoogle(): OAuth authentication
- logout(): Sign out and clear state
- fetchProfile(): Load user profile from users table
- checkAdmin(): Verify if user is in admins table
- updateProfile(data): Update user profile fields

### tradingStore.ts

**Location:** src/store/tradingStore.ts

**State:**

```typescript
{
  selectedSymbol: string | null,
  orderType: 'market' | 'limit' | 'stop',
  volume: number,
  leverage: number,
  stopLoss: number | null,
  takeProfit: number | null,
  isOrderExecuting: boolean,
  openPositions: Position[],
  pendingOrders: Order[],
  orderHistory: Order[]
}
```

**Actions:**

- selectSymbol(symbol): Set active trading symbol
- updateOrderForm(field, value): Update order form field
- executeOrder(): Submit order to trading engine
- closePosition(positionId): Close open position
- modifyPosition(positionId, sl, tp): Update SL/TP
- cancelOrder(orderId): Cancel pending order
- fetchPositions(): Load user's open positions
- fetchOrders(): Load order history

### portfolioStore.ts

**Location:** src/store/portfolioStore.ts

**State:**

```typescript
{
  wallet: Wallet | null,
  balance: number,
  equity: number,
  marginUsed: number,
  marginFree: number,
  marginLevel: number | null,
  floatingPnL: number
}
```

**Actions:**

- fetchWallet(): Load wallet data from database
- updateWallet(): Refresh wallet stats
- calculateEquity(): Sum balance + all position P&Ls
- calculateMargins(): Update margin used/free/level

### marketDataStore.ts

**Location:** src/store/marketDataStore.ts

**State:**

```typescript
{
  prices: Map<string, PriceData>,    // symbol -> { bid, ask, change, timestamp }
  chartData: Map<string, OHLCV[]>,   // symbol -> historical candles
  watchlist: string[],                // user's watchlist symbols
  connectionStatus: 'connected' | 'disconnected' | 'reconnecting',
  lastUpdate: number                  // timestamp of last price update
}
```

**Actions:**

- connectWebSocket(): Establish WS connection
- disconnectWebSocket(): Close WS connection
- subscribeToSymbol(symbol): Add symbol to WS subscription
- unsubscribeFromSymbol(symbol): Remove from subscription
- updatePrice(symbol, price): Handle incoming price update
- fetchChartData(symbol, interval): Load historical data
- addToWatchlist(symbol): Add symbol to user's watchlist
- removeFromWatchlist(symbol): Remove from watchlist

---

## Environment Configuration

### Required Environment Variables

**.env.local (for local development):**

```bash
# Supabase
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# Twelve Data API
VITE_TWELVE_DATA_API_KEY=your-api-key

# Google OAuth (optional for MVP, can add later)
VITE_GOOGLE_CLIENT_ID=your-google-client-id

# App Config
VITE_APP_NAME=TradeX Pro
VITE_DEFAULT_BALANCE=50000
```

**.env.example (committed to repo):**

```bash
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here

# Market Data API
VITE_TWELVE_DATA_API_KEY=your-api-key-here

# OAuth Providers
VITE_GOOGLE_CLIENT_ID=your-google-client-id-here

# Application Settings
VITE_APP_NAME=TradeX Pro
VITE_DEFAULT_BALANCE=50000
```

### Supabase Configuration Steps

**1. Create Supabase Project:**

- Sign up at supabase.com
- Create new project
- Note project URL and anon key

**2. Enable Auth Providers:**

- Go to Authentication > Providers
- Enable Email provider
- Enable Google OAuth provider (configure client ID/secret)
- Set redirect URL: `http://localhost:5173/auth/callback` (dev) and production URL

**3. Storage Setup:**

- Create bucket: `kyc-documents`
- Set as private bucket
- Configure RLS policies (see RLS section below)

**4. Database Migrations:**

- Use Supabase SQL Editor or migrations folder
- Run schema creation scripts for all tables
- Set up foreign key constraints
- Create indexes on frequently queried columns (user_id, symbol, kyc_status)

**5. Row Level Security (RLS) Policies:**

**users table:**

```sql
-- Users can read their own profile
CREATE POLICY "Users can view own profile"
ON users FOR SELECT
USING (auth.uid() = id);

-- Users can update their own profile (excluding KYC fields)
CREATE POLICY "Users can update own profile"
ON users FOR UPDATE
USING (auth.uid() = id);

-- Admins can view all users
CREATE POLICY "Admins can view all users"
ON users FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);

-- Admins can update all users
CREATE POLICY "Admins can update all users"
ON users FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);
```

**kyc_documents table:**

```sql
-- Users can view their own documents
CREATE POLICY "Users can view own documents"
ON kyc_documents FOR SELECT
USING (user_id = auth.uid());

-- Users can insert their own documents
CREATE POLICY "Users can upload documents"
ON kyc_documents FOR INSERT
WITH CHECK (user_id = auth.uid());

-- Admins can view all documents
CREATE POLICY "Admins can view all documents"
ON kyc_documents FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);
```

**kyc-documents storage bucket:**

```sql
-- Users can upload to their own folder
CREATE POLICY "Users can upload own KYC"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'kyc-documents'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- Users can view their own files
CREATE POLICY "Users can view own KYC"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'kyc-documents'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- Admins can view all files
CREATE POLICY "Admins can view all KYC"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'kyc-documents'
  AND EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);
```

**positions table:**

```sql
-- Users can view their own positions
CREATE POLICY "Users can view own positions"
ON positions FOR SELECT
USING (user_id = auth.uid());

-- Users can insert their own positions (via order execution)
CREATE POLICY "Users can create positions"
ON positions FOR INSERT
WITH CHECK (user_id = auth.uid());

-- Users can update their own positions (close, modify SL/TP)
CREATE POLICY "Users can update positions"
ON positions FOR UPDATE
USING (user_id = auth.uid());

-- Admins can view all positions
CREATE POLICY "Admins can view all positions"
ON positions FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);
```

**wallets table:**

```sql
-- Users can view their own wallet
CREATE POLICY "Users can view own wallet"
ON wallets FOR SELECT
USING (user_id = auth.uid());

-- Admins can view and update all wallets
CREATE POLICY "Admins can manage wallets"
ON wallets FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM admins WHERE admins.id = auth.uid()
  )
);
```

---

## Error Handling & Edge Cases

### Authentication Errors

**Scenario:** User enters wrong password
**Handling:**

- Show error message below form: "Invalid email or password"
- Clear password field
- Focus on password input
- Don't reveal whether email exists (security)

**Scenario:** Email not confirmed
**Handling:**

- Show message: "Please verify your email address. Check your inbox for confirmation link."
- Button to resend confirmation email
- After resending: "Confirmation email sent. Please check your inbox."

**Scenario:** User tries to access protected route without auth
**Handling:**

- Redirect to /login
- Store intended destination in localStorage
- After login, redirect to intended destination (or /dashboard if none)

### Registration Errors

**Scenario:** Email already registered
**Handling:**

- Show error on Step 1: "This email is already registered. Please login or use a different email."
- Link to /login page

**Scenario:** User under 18 years old
**Handling:**

- Show error on Step 2: "You must be at least 18 years old to register."
- Disable Next button
- Clear date of birth field

**Scenario:** File upload fails (network error)
**Handling:**

- Show error: "Upload failed. Please check your connection and try again."
- Keep file selected in form (don't lose progress)
- Retry button next to file input

**Scenario:** User closes browser mid-registration
**Handling:**

- If account created (Step 1 complete) but profile not complete → user can log in but redirected to complete remaining steps
- If no account created yet → must start over

### Trading Errors

**Scenario:** Insufficient margin
**Handling:**

- BUY/SELL button disabled (gray)
- Show error message: "Insufficient margin. Required: $220.00, Available: $150.00"
- Suggest: "Close positions or reduce volume/leverage"

**Scenario:** Market closed
**Handling:**

- Check trading hours before order execution
- Show error: "Market closed. [Symbol] trading hours: Mon-Fri 9:30 AM - 4:00 PM EST"
- Disable BUY/SELL buttons
- Show next open time

**Scenario:** WebSocket connection lost during trade
**Handling:**

- Show connection status indicator (red dot)
- Orders queued locally until reconnection
- On reconnect: Sync open positions from database
- If reconnection fails after 5 attempts: Show error "Connection lost. Please refresh page."

**Scenario:** Stop-loss/take-profit reached
**Handling:**

- Automatically close position at SL/TP price
- Create transaction record
- Update wallet balance
- Show notification: "Position closed: [symbol] at [price]. P&L: $X"
- Send email notification

**Scenario:** Stop-out triggered
**Handling:**

- Background job detects margin level ≤ 50%
- Close positions automatically (largest loss first)
- Show critical alert: "STOP-OUT: Positions closed due to insufficient margin"
- Email notification with details
- Transaction history shows stop-out events

### Admin Panel Errors

**Scenario:** Non-admin tries to access /admin
**Handling:**

- Redirect to /dashboard
- Show error toast: "You don't have permission to access the admin panel"
- Log unauthorized access attempt

**Scenario:** Admin approves KYC but balance assignment fails
**Handling:**

- Rollback KYC approval (set back to pending)
- Show error: "Failed to assign balance. Please try again."
- Log error for investigation

**Scenario:** Multiple admins review same KYC simultaneously
**Handling:**

- Use optimistic locking: Check kyc_status before update
- If already approved/rejected by another admin: Show message "This KYC has already been reviewed by [admin\_name]"
- Refresh pending list

### Market Data Errors

**Scenario:** Twelve Data API rate limit exceeded
**Handling:**

- Reduce WebSocket update frequency from 1s to 5s
- Show warning banner: "API rate limit approaching. Price updates may be delayed."
- Prioritize active symbol updates
- Cache historical data more aggressively

**Scenario:** Invalid symbol selected
**Handling:**

- Show error in trading panel: "Symbol not available"
- Clear selection
- Log error for investigation

**Scenario:** Historical data fetch fails
**Handling:**

- Show error in chart area: "Failed to load chart data. Retrying..."
- Attempt 3 retries with 2-second delay
- If all fail: Show message "Chart data unavailable. Please try again later."

### Data Consistency Errors

**Scenario:** Position P&L calculation error
**Handling:**

- Log error with position details
- Use last known valid P&L value
- Show warning to user: "P&L calculation issue. Please refresh page."
- Background job recalculates all positions

**Scenario:** Wallet balance mismatch
**Handling:**

- Compare wallet.balance with sum of transactions
- If mismatch detected: Lock wallet (prevent new trades)
- Admin notification: "Balance mismatch detected for user [email]"
- Admin must review and correct manually

---

## Testing Requirements

### Manual Test Scenarios (for MVP)

#### User Journey 1: Registration to First Trade

1. Navigate to /register
2. Complete all 4 steps of registration form
3. Upload valid KYC documents
4. Verify success page displayed
5. Admin logs in to /admin
6. Reviews and approves KYC
7. User logs in after approval
8. Verify $50,000 balance in portfolio footer
9. Select EURUSD from asset tree
10. Place market buy order (0.01 lots, 1:500 leverage)
11. Verify position appears in open positions
12. Verify P&L updates in real-time
13. Close position
14. Verify balance updated correctly

#### User Journey 2: Margin Call and Stop-Out

1. User opens large position consuming 90% of margin
2. Price moves against position
3. Verify margin level drops below 100%
4. Verify margin call warning appears
5. Verify cannot open new positions
6. Price continues moving against position
7. Margin level drops to 50%
8. Verify position automatically closed
9. Verify stop-out notification shown
10. Verify transaction history shows stop-out event

#### User Journey 3: Admin Balance Management

1. Admin logs in to /admin
2. Navigate to Balance Management tab
3. Search for user by email
4. Credit $10,000 with note "Bonus"
5. Verify balance updated
6. Verify transaction appears in history
7. User logs in
8. Verify balance shows $60,000

### Edge Cases to Test

- [ ] User with pending KYC tries to access dashboard → Redirected to waiting screen
- [ ] User with rejected KYC tries to log in → Shown rejection message
- [ ] Place order with exactly available margin → Should execute
- [ ] Place order with 1 cent more than available margin → Should reject
- [ ] Stop-loss exactly at current price → Should close immediately
- [ ] Take-profit exactly at current price → Should close immediately
- [ ] WebSocket disconnects → Should reconnect automatically
- [ ] WebSocket fails 5 times → Should show connection error
- [ ] Upload file larger than 10 MB → Should reject with error
- [ ] Upload unsupported file type (.txt, .doc) → Should reject with error
- [ ] Multiple admins approve same KYC simultaneously → Only one should succeed
- [ ] Close position while P&L still updating → Should use latest P&L value
- [ ] Logout while order executing → Order completes, appears after next login

---

## Deployment

### Frontend (Vercel)

**Steps:**

1. Connect GitHub repo to Vercel
2. Configure build settings:

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

3. Add environment variables in Vercel dashboard (same as .env.local)
4. Deploy main branch
5. Set up custom domain (optional)

### Backend (Supabase)

**Already hosted by Supabase:**

- Database (PostgreSQL)
- Authentication
- Storage
- Realtime subscriptions

**Production checklist:**

- [ ] Enable RLS on all tables
- [ ] Configure auth providers with production URLs
- [ ] Set up email templates (confirmation, KYC approval/rejection)
- [ ] Configure storage bucket policies
- [ ] Set up database backups
- [ ] Enable connection pooling
- [ ] Set up monitoring and alerts

### Post-Launch Monitoring

**Metrics to track:**

- User registrations per day
- KYC approval time (avg, median)
- Active users (DAU, MAU)
- Total trades executed
- Average position size
- WebSocket connection stability
- API rate limit usage (Twelve Data)
- Error rates (by category)

---

## Future Enhancements (Post-MVP)

**Not included in initial implementation, but noted for future consideration:**

1. **Social Features**

- Leaderboard based on P&L
- Copy trading (follow successful traders)
- Trading challenges/competitions

2. **Advanced Tools**

- Backtesting engine
- Algorithmic trading API
- Strategy builder (no-code)
- Economic calendar integration

3. **Mobile App**

- React Native or PWA
- Mobile-optimized trading interface
- Push notifications

4. **Analytics**

- Detailed performance analytics
- Trade journal
- Risk/reward metrics
- Win rate statistics

5. **Educational Content**

- Trading tutorials
- Video courses
- Interactive lessons
- Paper trading challenges for beginners

---

## Implementation Priority

**Week 1-2: Foundation**

- Set up Vite + React + TypeScript project
- Configure Tailwind CSS + Mantine
- Set up Supabase (database schema, auth, storage)
- Implement authentication (login, register, logout)
- Create basic routing and protected routes
- Build registration form (Steps 1-4)
- Implement KYC document upload

**Week 3-4: Trading Core**

- Integrate Twelve Data API (WebSocket + REST)
- Build dashboard layout (4-panel design)
- Implement asset tree and market watch
- Create trading panel with order form
- Build TradingView charts integration
- Implement order execution logic
- Add position management (open, close, modify)
- Build portfolio footer with real-time stats

**Week 5: Admin & Polish**

- Build admin panel (all 4 tabs)
- Implement KYC review workflow
- Add balance management features
- Implement notification system (email + in-app)
- Add error handling and edge case coverage
- Optimize performance (lazy loading, memoization)
- Add loading states and animations

**Week 6: Testing & Launch**

- Manual testing of all user journeys
- Fix bugs and issues
- Write README and documentation
- Deploy to Vercel (frontend)
- Configure production Supabase
- Final security audit
- Soft launch with beta testers
- Collect feedback

---

## Success Criteria (MVP Launch)

**Feature Completeness:**

- [x] User registration with 4-step form ✓
- [x] KYC document upload and storage ✓
- [x] Admin KYC review and approval ✓
- [x] Real-time market data (5 asset classes) ✓
- [x] Trading interface with market/limit/stop orders ✓
- [x] Position management with P&L tracking ✓
- [x] Margin calculation and risk management ✓
- [x] Portfolio dashboard with real-time updates ✓
- [x] Admin balance management ✓

**Performance Targets:**

- Page load time < 3 seconds
- Price updates < 2 seconds latency
- Order execution < 500ms (simulated)
- Dashboard interactive in < 1 second

**User Experience:**

- Intuitive IC Markets-inspired UI
- Clear error messages
- Responsive design (desktop only for MVP)
- Dark theme throughout
- Loading states for all async operations

**Security:**

- RLS enabled on all Supabase tables
- Auth tokens secure (httpOnly cookies)
- KYC documents encrypted at rest
- Admin access properly restricted
- Input validation on all forms

**Stability:**

- WebSocket auto-reconnect on disconnect
- Graceful error handling
- No data loss on connection issues
- Transaction logging for audit trail

---

## Open Questions & Decisions

### Resolved:

✅ TypeScript vs JavaScript → **TypeScript for type safety**
✅ Auth method → **Email/password + Google OAuth**
✅ Admin model → **Separate admins table**
✅ Order execution → **Realistic slippage simulation**
✅ Margin thresholds → **Call at 100%, stop-out at 50%**
✅ Panel layout → **Fixed with collapse buttons**
✅ Registration flow → **One session, must complete**
✅ Admin notifications → **Both email and in-app badge**

### To Be Confirmed:

- Default symbol list (which specific stocks, commodities, indices to include)
- Email template designs (branding, copy)
- Legal disclaimer exact wording
- Terms of Service and Privacy Policy content

---

## Files to Create

**Configuration Files:**

- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript configuration
- `vite.config.ts` - Vite build configuration
- `tailwind.config.js` - Tailwind CSS customization
- `postcss.config.js` - PostCSS configuration
- `.env.example` - Environment variable template
- `.eslintrc.js` - ESLint rules (optional but recommended)

**Source Files (all in tradex-pro/src/):**

- `main.tsx` - App entry point
- `App.tsx` - Main app component with routing
- `index.css` - Global styles and Tailwind imports
- `vite-env.d.ts` - Vite type declarations

**Config Files:**

- `config/assets.ts` - Symbol definitions with leverage rules
- `config/constants.ts` - App-wide constants

**Type Definitions:**

- `types/user.ts` - User, UserProfile, Admin types
- `types/trading.ts` - Position, Order, Symbol types
- `types/market.ts` - PriceData, OHLCV types
- `types/admin.ts` - Admin-specific types

**Services:**

- `services/supabase.ts` - Supabase client initialization
- `services/marketData.ts` - Twelve Data API integration
- `services/tradingEngine.ts` - Order execution, P&L calculations
- `services/kyc.ts` - KYC document handling

**Stores:**

- `store/authStore.ts` - Authentication state
- `store/tradingStore.ts` - Trading state
- `store/portfolioStore.ts` - Portfolio state
- `store/marketDataStore.ts` - Market data state

**Utils:**

- `utils/calculations.ts` - Margin, P&L, leverage calculations
- `utils/formatting.ts` - Number, currency, date formatting
- `utils/validation.ts` - Form validation helpers

**Hooks:**

- `hooks/useAuth.ts` - Authentication hook
- `hooks/useMarketData.ts` - Market data hook
- `hooks/useTradingPanel.ts` - Trading panel hook

**Components - Layout:**

- `components/layout/Header.tsx`
- `components/layout/ProtectedRoute.tsx`

**Components - Auth:**

- `components/auth/LoginForm.tsx`
- `components/auth/RegisterForm.tsx` (multi-step)
- `components/auth/GoogleAuthButton.tsx`

**Components - Trading:**

- `components/trading/AssetTree.tsx`
- `components/trading/MarketWatch.tsx`
- `components/trading/TradingPanel.tsx`
- `components/trading/PortfolioFooter.tsx`
- `components/trading/PositionsList.tsx`
- `components/trading/OrdersList.tsx`

**Components - Charts:**

- `components/charts/TradingChart.tsx`

**Components - Admin:**

- `components/admin/KYCReview.tsx`
- `components/admin/UserManagement.tsx`
- `components/admin/BalanceManagement.tsx`
- `components/admin/SystemOverview.tsx`

**Components - Shared:**

- `components/shared/Button.tsx`
- `components/shared/Input.tsx`
- `components/shared/Modal.tsx`
- `components/shared/Notification.tsx`
- `components/shared/LoadingSpinner.tsx`

**Pages:**

- `pages/Landing.tsx`
- `pages/Login.tsx`
- `pages/Register.tsx`
- `pages/Dashboard.tsx` (main 4-panel trading interface)
- `pages/KYC.tsx` (waiting screen for pending KYC)
- `pages/KYCSubmitted.tsx` (success page)
- `pages/Admin.tsx`
- `pages/Positions.tsx`
- `pages/History.tsx`
- `pages/Settings.tsx`

**Supabase:**

- `supabase/migrations/001_initial_schema.sql` - Create all tables
- `supabase/migrations/002_rls_policies.sql` - Row level security
- `supabase/migrations/003_storage_setup.sql` - Storage bucket and policies

---

## Final Implementation Notes

**Code Quality Standards:**

- Use TypeScript strict mode
- Prop types defined for all components
- Error boundaries for component error handling
- Consistent naming conventions (camelCase for variables, PascalCase for components)
- Comments for complex logic (especially calculations)
- ESLint for code linting
- Prettier for code formatting (optional)

**Performance Optimization:**

- Lazy load pages with React.lazy() and Suspense
- Memoize expensive calculations with useMemo
- Debounce search inputs
- Virtual scrolling for long lists (positions, orders)
- Optimize re-renders with React.memo for pure components
- Cache market data to reduce API calls

**Accessibility:**

- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Focus management in modals
- Color contrast meeting WCAG AA standards
- Screen reader support for critical features

**Browser Support:**

- Chrome 90+
- Firefox 88+
- Edge 90+
- Safari 14+
- Desktop only (no mobile optimization for MVP)

---

**This specification is complete and ready for implementation. All architectural decisions have been made, all workflows defined, and all edge cases documented. The implementation agent has everything needed to build TradeX Pro exactly as envisioned.**
