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
          charcoal: '#3D3833',
          charcoalMid: '#4A4540',
          cream: '#FAF8F5',
          creamDark: '#F0EDE8',
          warm: '#C4956A',
          warmLight: '#D4A87A',
          warmDark: '#A67B52',
          sage: '#7A8F7E',
          sageDark: '#5C6E5F',
          stone: '#928B84',
          stoneLight: '#B5AEA7',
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
      borderRadius: { 'card': '12px', 'btn': '6px' },
    },
  },
  plugins: [],
};
