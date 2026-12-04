/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FFF7F2',
          100: '#FFF1E8',
          200: '#FFE0CC',
          300: '#FEC49B',
          400: '#FB9A54',
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
        },
        surface: '#FFFDFC',
        surface2: '#FFF7F2',
        card: '#FFFFFF',
        ink: '#292524',
        muted: '#78716C',
        line: '#F1E7E1',
        success: '#16A34A',
        warning: '#D97706',
        error: '#DC2626',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 3px rgba(41,37,36,0.06), 0 1px 2px rgba(41,37,36,0.04)',
        lift: '0 6px 20px rgba(249,115,22,0.10)',
      },
    },
  },
  plugins: [],
};
