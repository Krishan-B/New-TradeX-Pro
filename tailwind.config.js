/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark theme colors matching IC Markets style
        'bg-primary': '#0f0f0f',
        'bg-secondary': '#1a1a1a',
        'bg-tertiary': '#0a0a0a',
        'border-color': '#333333',
        'text-primary': '#e0e0e0',
        'text-secondary': '#999999',
        'text-muted': '#666666',
        'brand': '#4a9eff',
        'success': '#26a69a',
        'danger': '#ef5350',
        'warning': '#ffa726',
        'info': '#42a5f5',
        'price-up': '#26a69a',
        'price-down': '#ef5350',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
