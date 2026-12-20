/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        stone: {
          50: '#faf9f7',
          100: '#f3f0ec',
          200: '#e6e0d8',
          800: '#2b2623',
          900: '#1c1816',
        },
        terracotta: {
          500: '#b85d3b',
          600: '#9e4c2e',
          700: '#823d24',
        },
      },
    },
  },
  plugins: [],
}
