/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        warm: {
          50: '#fef9ee',
          100: '#fef0d4',
          200: '#fddca8',
          300: '#fbc171',
          400: '#f89d37',
          500: '#f67d14',
          600: '#e7600a',
          700: '#c0470b',
          800: '#983810',
          900: '#7b2f10',
        }
      },
    },
  },
  plugins: [],
}
