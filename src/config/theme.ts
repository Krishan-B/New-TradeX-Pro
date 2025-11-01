// IC Markets inspired design tokens

export const COLORS = {
  primary: '#00A859', // IC Markets green
  secondary: '#28A745', // Secondary green for hover states
  dark: '#1A1A1A', // Dark backgrounds
  white: '#FFFFFF',
  border: '#333333',
  text: {
    primary: '#FFFFFF',
    secondary: '#999999',
    dark: '#1A1A1A',
  },
  gradients: {
    heroGreen: 'linear-gradient(135deg, #00A859 0%, #28A745 100%)',
    darkGreen: 'linear-gradient(135deg, #1A1A1A 0%, #00A859 100%)',
  },
};

export const TYPOGRAPHY = {
  fontFamily: {
    heading: '"Montserrat", sans-serif',
    body: '"Open Sans", sans-serif',
  },
  fontWeights: {
    regular: '400',
    semibold: '600',
    bold: '700',
  },
};

export const SHADOWS = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px rgba(0, 0, 0, 0.1)',
};

export const BORDERS = {
  radius: {
    sm: '4px',
    md: '6px',
    lg: '8px',
    full: '9999px',
  },
};

export const TRANSITIONS = {
  DEFAULT: '0.3s ease',
  FAST: '0.15s ease',
  SLOW: '0.5s ease',
};

// Trust badges and ratings
export const TRUST_INDICATORS = {
  trustpilotStars: '★★★★★',
  trustpilotScore: '4.8',
  regulatoryBadges: ['ASIC', 'CySEC', 'FCA'],
};

// Social proof metrics
export const METRICS = {
  tradingVolume: '$1.1 Trillion',
  activeClients: '89,000+',
  execution: '0.0 ms',
  spreads: '0.0 pips',
};

// Layout constants
export const LAYOUT = {
  maxWidth: '1200px',
  containerPadding: '1rem',
  headerHeight: '80px',
  mobileHeaderHeight: '60px',
};

// Z-index stacking
export const Z_INDEX = {
  header: 1000,
  dropdown: 1100,
  modal: 1200,
  tooltip: 1300,
  toast: 1400,
};
