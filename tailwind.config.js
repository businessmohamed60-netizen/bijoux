/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        stone: {
          50: '#f8f6f0', 100: '#f0ece2', 200: '#e3ddcf', 300: '#d1c5b0',
          400: '#b4a487', 500: '#8d7d61', 600: '#6d6049', 700: '#514b39',
          800: '#30372d', 900: '#12261c', 950: '#07140e',
        },
        forest: {
          950: '#04120b', 900: '#071b12', 850: '#0a281b',
          800: '#0d3524', 700: '#14503a',
        },
        gold: { 300: '#e8cf9f', 400: '#d9bc7f', 500: '#c9a86a', 600: '#a9884e' },
        cream: { 50: '#fbf8f1', 100: '#f7f1e5', 200: '#efe6d3' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
        body: ['"Jost"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
