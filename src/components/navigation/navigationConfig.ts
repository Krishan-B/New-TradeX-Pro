export interface MenuItem {
  label: string;
  path?: string;
  items?: MenuItem[];
}

// Top bar menu items
export const topMenuItems: MenuItem[] = [
  { label: 'Client', path: '/client' },
  { label: 'Partners', path: '/partners' },
  { label: 'Blog', path: '/blog' },
];

// Main navigation items
export const mainMenuItems: MenuItem[] = [
  {
    label: 'Quickstart',
    items: [
      { label: 'How to Register', path: '/quickstart/register' },
      { label: 'How to Demo Trade', path: '/quickstart/demo' },
      { label: 'Quick Tour', path: '/quickstart/tour' },
    ],
  },
  {
    label: 'Trading',
    items: [
      { label: 'Forex', path: '/trading/forex' },
      { label: 'Commodities', path: '/trading/commodities' },
      { label: 'Indices', path: '/trading/indices' },
      { label: 'Cryptocurrency', path: '/trading/crypto' },
      { label: 'Shares', path: '/trading/shares' },
    ],
  },
  {
    label: 'Platforms',
    items: [
      { label: 'MetaTrader 4', path: '/platforms/mt4' },
      { label: 'MetaTrader 5', path: '/platforms/mt5' },
      { label: 'cTrader', path: '/platforms/ctrader' },
    ],
  },
  {
    label: 'More',
    items: [
      { label: 'About Us', path: '/about' },
      { label: 'Contact', path: '/contact' },
      { label: 'Help Centre', path: '/help' },
      { label: 'Education', path: '/education' },
    ],
  },
];
