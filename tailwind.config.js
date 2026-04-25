/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      },
      colors: {
        background: '#0B0F19',
        panel: '#1A1F2E',
        panelHover: '#23293D',
        primary: '#6366F1',
        primaryHover: '#4F46E5',
        neonPink: '#EC4899',
        neonGreen: '#10B981',
        neonYellow: '#F59E0B',
      }
    },
  },
  plugins: [],
}
