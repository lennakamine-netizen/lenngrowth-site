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
          charcoal: '#1C1C1A',
          charcoalMid: '#2E2E2B',
          cream: '#F5F4EF',
          creamDark: '#EAE9E2',
          amber: '#D4882A',
          amberLight: '#F0A940',
          forest: '#2A4034',
          stone: '#7A7878',
        },
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      fontSize: {
        'display': ['48px', { lineHeight: '1.1', fontWeight: '400' }],
        'h1': ['28px', { lineHeight: '1.2', fontWeight: '400' }],
        'h2': ['22px', { lineHeight: '1.3', fontWeight: '400' }],
      },
      letterSpacing: { 'caps': '0.08em' },
      borderRadius: { 'card': '8px', 'btn': '2px' },
      spacing: {
        'xs': '4px', 'sm-space': '8px', 'md-space': '16px',
        'lg-space': '32px', 'xl-space': '48px', '2xl-space': '64px',
      },
    },
  },
  plugins: [],
};
