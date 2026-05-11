/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'zen': ['"Noto Sans JP"', 'sans-serif'],
      },
      colors: {
        'sakura': '#F8E1E9',
        'mizu': '#E3F2FD',
        'sumi': '#2D3748',
        'fog': '#F7FAFC',
      }
    },
  },
  plugins: [],
}