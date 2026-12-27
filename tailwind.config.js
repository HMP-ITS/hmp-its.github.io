/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        its: {
          blue: '#013880',
          dark: '#00224F',
          darker: '#001433',
          light: '#0A58CA',
          cyan: '#0284C7',
          teal: '#0D9488',
          gold: '#EAA023',
          yellow: '#F59E0B',
          surface: '#F8FAFC',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

