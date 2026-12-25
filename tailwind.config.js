/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0a1f44', 800: '#0e2a5c', 700: '#123a7a', 600: '#1a4a96' },
        gold: { DEFAULT: '#d4a017', 500: '#e0b52a', 400: '#e8c34a', 300: '#f0d878' }
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'Arial', 'sans-serif']
      }
    }
  },
  plugins: []
}
