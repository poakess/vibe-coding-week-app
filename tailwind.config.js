/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter','ui-sans-serif','system-ui'] },
      colors: {
        primary: {
          50: '#eef2ff', 100: '#e0e7ff', 200: '#c7d2fe', 300: '#a5b4fc',
          400: '#818cf8', 500: '#6366f1', 600: '#4f46e5', 700: '#4338ca',
          800: '#3730a3', 900: '#312e81'
        },
        accent: { 500: '#22d3ee' }
      },
      boxShadow: {
        glow: '0 0 0 2px rgba(99,102,241,.25), 0 0 40px 6px rgba(34,211,238,.15)'
      }
    },
  },
  plugins: [],
}
