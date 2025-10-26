/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef7ee',
          100: '#fdeed6',
          200: '#fad9ac',
          300: '#f6bf77',
          400: '#f19a40',
          500: '#ee7f1a',
          600: '#df6510',
          700: '#b84d10',
          800: '#933d14',
          900: '#773414',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}