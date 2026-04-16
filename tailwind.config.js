/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ["'Syne'", "sans-serif"],
        'dm-sans': ["'DM Sans'", "sans-serif"],
      },
      colors: {
        'primary': '#06b6d4',
        'primary-light': '#22d3ee',
        'secondary': '#8b5cf6',
        'tertiary': '#ec4899',
        'accent': '#06b6d4',
        'success': '#10b981',
        'danger': '#ef4444',
      },
    },
  },
  plugins: [],
}
