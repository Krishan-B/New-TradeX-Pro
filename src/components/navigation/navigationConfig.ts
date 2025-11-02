export interface MenuItem {
  label: string;
  path?: string;
  items?: MenuItem[];
}

// Utility navigation items
export const utilityNavItems: MenuItem[] = [
  { label: 'IC Social', path: '/social' },
  { label: 'WebTrader', path: '/webtrader' },
  { label: 'Start Trading', path: '/start-trading' },
  { label: 'Try a Free Demo', path: '/demo' },
  { label: 'Contact Us', path: '/contact' },
];

// Language selector options
export const languageOptions = [
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
  { code: 'cn', label: 'CN' },
  { code: 'ar', label: 'AR' },
];

// Main navigation items
export const mainMenuItems: MenuItem[] = [
  {
    label: 'Quickstart',
    items: [
      { label: 'Open Live Account', path: '/register' },
      { label: 'Open Demo Account', path: '/demo' },
      { label: 'Trading Costs', path: '/costs' },
      { label: 'Trading Hours', path: '/hours' },
      { label: 'Account Types', path: '/account-types' },
    ],
  },
  {
    label: 'Trading',
    items: [
      { label: 'Forex Trading', path: '/trading/forex' },
      { label: 'Commodities Trading', path: '/trading/commodities' },
      { label: 'Indices Trading', path: '/trading/indices' },
      { label: 'Cryptocurrency Trading', path: '/trading/crypto' },
      { label: 'Share CFDs', path: '/trading/shares' },
      { label: 'Spreads & Conditions', path: '/trading/conditions' },
    ],
  },
  {
    label: 'Platforms',
    items: [
      { label: 'MetaTrader 4', path: '/platforms/mt4' },
      { label: 'MetaTrader 5', path: '/platforms/mt5' },
      { label: 'cTrader', path: '/platforms/ctrader' },
      { label: 'WebTrader', path: '/platforms/webtrader' },
      { label: 'Mobile Trading', path: '/platforms/mobile' },
    ],
  },
  {
    label: 'More',
    items: [
      { label: 'About IC Markets', path: '/about' },
      { label: 'Why Choose Us', path: '/why-us' },
      { label: 'Education', path: '/education' },
      { label: 'Help Centre', path: '/help' },
      { label: 'Market Analysis', path: '/analysis' },
      { label: 'Partnership Programs', path: '/partners' },
    ],
  },
];
