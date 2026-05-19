/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'crimson': '#D72638',
        'royal-blue': '#1B4DDA',
        'mustard': '#F4C542',
        'deep-black': '#121212',
        'warm-cream': '#F5E9D4',
        'retro-orange': '#F97316',
        'dusty-teal': '#2A9D8F',
        'olive': '#7A8B52',
        'soft-peach': '#F7C6A3',
        'sky-blue': '#8ECAE6',
        'brick': '#8C3B2A',
        'warm-gray': '#6B6B6B',
        'bg-gray': '#ECECEC',
      },
      fontFamily: {
        'condensed': ['Anton', 'Bebas Neue', 'Arial Narrow', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
