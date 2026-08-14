/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cs: {
          dark: '#0a0d14',
          card: '#121824',
          accent: '#e58e26',
          gold: '#f1c40f',
          neon: '#00d2d3',
          crimson: '#ff4757',
          blue: '#1e90ff'
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Orbitron', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      },
      boxShadow: {
        'glow-gold': '0 0 25px rgba(241, 196, 15, 0.45)',
        'glow-cyan': '0 0 25px rgba(0, 210, 211, 0.45)',
        'glow-orange': '0 0 25px rgba(229, 142, 38, 0.45)'
      }
    },
  },
  plugins: [],
}
