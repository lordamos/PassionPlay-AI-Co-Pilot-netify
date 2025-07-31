/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-background': '#121212',
        'brand-surface': '#1e1e1e',
        'brand-primary': '#E0218A',
        'brand-primary-hover': '#C01A76',
        'brand-secondary': '#FFC700',
        'brand-text-primary': '#EAEAEA',
        'brand-text-secondary': '#A0A0A0',
        'brand-border': '#333333',
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}