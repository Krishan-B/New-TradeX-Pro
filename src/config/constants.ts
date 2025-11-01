// Application Constants

// Margin Risk Thresholds (IC Markets standard)
export const MARGIN_CALL_LEVEL = 100; // Percentage
export const STOP_OUT_LEVEL = 50; // Percentage

// Default Balance
export const DEFAULT_BALANCE = parseFloat(import.meta.env.VITE_DEFAULT_BALANCE || '50000');

// KYC Document Requirements
export const KYC_MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB in bytes
export const KYC_ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];

// Order Execution Settings
export const ORDER_EXECUTION_DELAY_MIN = 100; // milliseconds
export const ORDER_EXECUTION_DELAY_MAX = 500; // milliseconds

// Slippage Ranges by Asset Class (in percentage)
export const SLIPPAGE_RANGES = {
  forex: { min: 0.00002, max: 0.0002 }, // 0-2 pips
  stocks: { min: 0.0001, max: 0.0005 }, // 0.01-0.05%
  crypto: { min: 0.0005, max: 0.0015 }, // 0.05-0.15%
  indices: { min: 0.0001, max: 0.0004 }, // 0.5-2 points equivalent
  commodities: { min: 0.0002, max: 0.0008 }, // 0.02-0.08%
};

// Market Data Settings
export const PRICE_UPDATE_INTERVAL = 2000; // milliseconds (2 seconds)
export const WEBSOCKET_RECONNECT_DELAY = 5000; // milliseconds
export const WEBSOCKET_MAX_RETRIES = 5;
export const CHART_DATA_CACHE_DURATION = 60000; // 1 minute

// Panel Dimensions (in pixels)
export const PANEL_DIMENSIONS = {
  assetTreeWidth: 250,
  marketWatchHeight: 200,
  tradingPanelWidth: 300,
  portfolioFooterHeight: 80,
  headerHeight: 60,
  collapsedPanelSize: 30,
};

// Pagination
export const ORDERS_PER_PAGE = 20;
export const TRANSACTIONS_PER_PAGE = 20;
export const ACTIVITY_FEED_LIMIT = 50;

// Admin Settings
export const ADMIN_ACTIVITY_REFRESH_INTERVAL = 30000; // 30 seconds
export const ADMIN_NOTIFICATION_REFRESH_INTERVAL = 60000; // 1 minute

// Validation Rules
export const PASSWORD_MIN_LENGTH = 8;
export const MIN_AGE_REQUIREMENT = 18;
export const PHONE_VALIDATION_REGEX = /^\+?[1-9]\d{1,14}$/;

// Currency Format
export const DEFAULT_CURRENCY = 'USD';
export const CURRENCY_DECIMALS = 2;

// Notification Duration
export const NOTIFICATION_DURATION = 5000; // milliseconds

// Local Storage Keys
export const STORAGE_KEYS = {
  PANEL_COLLAPSE_STATE: 'tradex_panel_collapse_state',
  WATCHLIST: 'tradex_watchlist',
  SELECTED_SYMBOL: 'tradex_selected_symbol',
  CHART_CONFIG: 'tradex_chart_config',
};

// Route Paths
export const ROUTES = {
  LANDING: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  KYC: '/kyc',
  KYC_SUBMITTED: '/kyc-submitted',
  ADMIN: '/admin',
  POSITIONS: '/positions',
  HISTORY: '/history',
  SETTINGS: '/settings',
};

// API Endpoints (Supabase tables)
export const TABLES = {
  USERS: 'users',
  ADMINS: 'admins',
  KYC_DOCUMENTS: 'kyc_documents',
  WALLETS: 'wallets',
  POSITIONS: 'positions',
  ORDERS: 'orders',
  TRANSACTIONS: 'transactions',
};

// Supabase Storage
export const STORAGE_BUCKETS = {
  KYC_DOCUMENTS: 'kyc-documents',
};

// App Metadata
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'TradeX Pro';
export const APP_DESCRIPTION = 'Multi-Asset CFD Paper Trading Platform';
export const LEGAL_DISCLAIMER =
  'TradeX Pro is a simulation platform. Not affiliated with IC Markets or any financial institution. No real capital at risk.';
