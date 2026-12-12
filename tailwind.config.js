/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        stone: {
          50: '#f8f6f0',
          100: '#f0ece2',
          200: '#e3ddcf',
          300: '#d1c5b0',
          400: '#b4a487',
          500: '#8d7d61',
          600: '#6d6049',
          700: '#514b39',
          800: '#30372d',
          900: '#12261c',
          950: '#07140e',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
