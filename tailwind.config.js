/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#D4A017',
          dark: '#B8860B',
          light: '#F3E5AB',
          50: '#FDF9EC',
          100: '#FAF0CA',
          500: '#D4A017',
          600: '#B8860B',
          700: '#9A6F09',
        },
        luxury: {
          black: '#111111',
          charcoal: '#1C1C1C',
          cream: '#FAFAF7',
          gray: '#777777',
          border: '#E8E3D5',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 20px 50px -12px rgba(17, 17, 17, 0.12)',
        gold: '0 10px 30px -8px rgba(212, 160, 23, 0.35)',
      },
    },
  },
  plugins: [],
};
