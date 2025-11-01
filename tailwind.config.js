/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // IC Markets inspired green theme
        brand: '#00A859', // Primary green
        'brand-secondary': '#28A745', // Secondary green
        'bg-primary': '#1A1A1A',
        'bg-secondary': '#222222',
        'bg-tertiary': '#151515',
        'border-color': '#333333',
        'text-primary': '#FFFFFF',
        'text-secondary': '#999999',
        'text-muted': '#666666',
        success: '#00A859',
        danger: '#ef5350',
        warning: '#ffa726',
        info: '#42a5f5',
        'price-up': '#00A859',
        'price-down': '#ef5350',
      },
    },
  },
  plugins: [require('@tailwindcss/aspect-ratio')],
  darkMode: 'class',
};
