/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0a0f1c',
          deeper: '#060b16',
          navy: '#111827',
          accent: '#06b6d4',
          accentLight: '#22d3ee',
          purple: '#8b5cf6',
          glow: '#0ea5e9',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
