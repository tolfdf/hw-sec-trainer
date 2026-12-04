/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#1a1a2e',
          surface: '#16213e',
          accent: '#0f3460',
          text: '#eaeaea',
          muted: '#a0a0a0'
        }
      },
      fontSize: {
        'mobile-lg': '1.125rem',
        'mobile-xl': '1.25rem',
      }
    },
  },
  plugins: [],
}
