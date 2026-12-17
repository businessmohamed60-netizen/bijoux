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
        // Palette de la refonte d'accueil (ajout, sans toucher aux couleurs existantes)
        forest: { 700: '#14503a', 800: '#0d3524', 850: '#0a281b', 900: '#071b12', 950: '#04120b' },
        gold: { 300: '#e8cf9f', 400: '#d9bc7f', 500: '#c9a86a', 600: '#a9884e' },
        cream: { 50: '#fbf8f1', 100: '#f7f1e5', 200: '#efe6d3' },
        // Palette de la page Philosophie (valeurs propres, pour ne pas modifier celles de l'accueil)
        pforest: { 950: '#04120b', 900: '#071b12', 800: '#10271d', 700: '#102c20', 600: '#12261c', 500: '#14503a', 400: '#1b3a2b' },
        pgold: { 800: '#8d7040', 600: '#b89b67', 500: '#c9a86a', 400: '#d7b56d', 300: '#e6ca8b', 200: '#ecd39b', 100: '#f1dfb1' },
        pcream: { 50: '#fbf8f1', 100: '#f7f1e5', 200: '#f3efe9', 300: '#f0e8da' },
        pstone: { 50: '#fafaf9', 100: '#f5f5f4', 200: '#e7e5e4', 300: '#d6d3d1', 400: '#a8a29e', 500: '#78716c', 600: '#57534e', 700: '#44403c', 800: '#292524', 900: '#1c1917', 950: '#0c0a09' },
      },
      // Valeurs utilisées par la refonte (Tailwind 4 les accepte nativement, pas Tailwind 3)
      opacity: { 72: '0.72', 82: '0.82', 92: '0.92', 98: '0.98' },
      spacing: { 4.5: '1.125rem' },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Jost"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
