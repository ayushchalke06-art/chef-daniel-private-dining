/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#141414',
          800: '#1d1d1d',
          700: '#262626',
          600: '#333333',
        },
        ivory: {
          DEFAULT: '#F8F5F0',
          dark: '#EFEAE2',
        },
        champagne: {
          DEFAULT: '#C5A059',
          light: '#D9BC7F',
          dark: '#A8823F',
        },
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Jost', 'Avenir Next', 'Avenir', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
    },
  },
  plugins: [],
};
