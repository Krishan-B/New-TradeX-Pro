/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Euclid Circular A', 'sans-serif'],
        display: ['Euclid Circular A', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['3.5rem', { lineHeight: '1.2', fontWeight: '600' }],
        'display-lg': ['3rem', { lineHeight: '1.2', fontWeight: '600' }],
        display: ['2.5rem', { lineHeight: '1.2', fontWeight: '600' }],
        h1: ['2rem', { lineHeight: '1.3', fontWeight: '600' }],
        h2: ['1.75rem', { lineHeight: '1.3', fontWeight: '600' }],
        h3: ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
        h4: ['1.25rem', { lineHeight: '1.3', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.5' }],
        body: ['1rem', { lineHeight: '1.5' }],
        small: ['0.875rem', { lineHeight: '1.5' }],
        xs: ['0.75rem', { lineHeight: '1.5' }],
      },
      colors: {
        // IC Markets Official Brand Colors
        brand: '#00B140', // Primary IC Markets Green
        'brand-secondary': '#009935', // Darker Green for hover states
        'brand-light': '#00D64B', // Lighter Green for accents
        'bg-primary': '#111111', // Main background
        'bg-secondary': '#1A1A1A', // Secondary background
        'bg-tertiary': '#222222', // Tertiary background
        'border-color': '#333333',
        'text-primary': '#FFFFFF',
        'text-secondary': '#B3B3B3',
        'text-muted': '#666666',
        success: '#00B140',
        danger: '#FF3B30',
        warning: '#FF9500',
        info: '#0A84FF',
        'price-up': '#00B140',
        'price-down': '#FF3B30',
      },
    },
  },
  plugins: [require('@tailwindcss/aspect-ratio')],
  darkMode: 'class',
};
