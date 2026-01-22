/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './components/**/*.{js,ts,jsx,tsx}',
    './App.tsx',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C41E3A',
          dark: '#8B0000',
        },
        secondary: {
          DEFAULT: '#009A49',
        },
        accent: {
          DEFAULT: '#FF6B35',
        },
        background: {
          DEFAULT: '#ffffff',
          dark: '#1a1a2e',
        },
        foreground: {
          DEFAULT: '#000000',
          dark: '#ffffff',
        }
      },
      fontFamily: {
        sans: ['Work Sans', 'sans-serif'],
        display: ['Bebas Neue', 'cursive'],
      },
    },
  },
  plugins: [],
}
