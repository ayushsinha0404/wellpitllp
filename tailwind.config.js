/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Chemical manufacturing company color palette
        'chemical-dark': '#1a2332',
        'chemical-blue': '#003d82',
        'chemical-light': '#e8f0f8',
        'chemical-accent': '#ff6b35',
        'chemical-gray': '#6b7280',
        'chemical-border': '#d1d5db',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
