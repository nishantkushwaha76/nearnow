/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      colors: {
        orange: {
          DEFAULT: '#F97316',
          light: '#FFF7ED',
          border: '#FED7AA',
        },
        navy: {
          DEFAULT: '#0F172A',
          light: '#1E293B',
        },
      },
    },
  },
  plugins: [],
}
