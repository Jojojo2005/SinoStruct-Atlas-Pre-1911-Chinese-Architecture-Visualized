/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'arch-primary': '#8B4513', // SaddleBrown
        'arch-secondary': '#D2B48C', // Tan
        'arch-accent': '#CD853F', // Peru
      }
    },
  },
  plugins: [],
}
