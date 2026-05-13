/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        peach: {
          50:  '#fff9f5',
          100: '#ffe8d5',
          200: '#ffd1b0',
          300: '#ffb380',
          400: '#ff8f4f',
        },
        blush: {
          50:  '#fff5f7',
          100: '#fce8ed',
          200: '#f9c9d4',
          300: '#f3a0b3',
          400: '#e8718e',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
