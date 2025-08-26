/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f7f7',
          100: '#ccefef',
          200: '#99dfdf',
          300: '#66cfcf',
          400: '#33bfbf',
          500: '#0D8A8C', // Primary teal color
          600: '#0b7e7f',
          700: '#096e6f',
          800: '#075e5f',
          900: '#054e4f',
        },
        secondary: {
          50: '#e6ebed',
          100: '#ccd7db',
          200: '#99afb7',
          300: '#668793',
          400: '#335f6f',
          500: '#13293D', // Secondary navy color
          600: '#102537',
          700: '#0e2031',
          800: '#0c1c2b',
          900: '#0a1825',
        },
        accent: {
          50: '#f8f9fa',
          100: '#f1f3f5',
          200: '#e9ecef',
          300: '#dee2e6',
          400: '#ced4da',
          500: '#adb5bd',
          600: '#6c757d',
          700: '#495057',
          800: '#343a40',
          900: '#212529',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
};