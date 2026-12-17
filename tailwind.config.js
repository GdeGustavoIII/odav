/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta oficial de Odav
        abyss: '#0E0D11', // fundo principal
        night: '#17151C', // superfícies / cartões
        gold: '#C5A059', // destaque, títulos, bordas
        parchment: '#EAE4D7', // texto principal
        blood: '#9E2A2B', // perigo, spoilers, desviantes
        arcane: '#7B4B94', // magia, planos, onomancia
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        serif: ['Lora', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(197,160,89,.35), 0 8px 30px -10px rgba(197,160,89,.25)',
        arcane: '0 0 0 1px rgba(123,75,148,.45), 0 8px 30px -10px rgba(123,75,148,.35)',
      },
      backgroundImage: {
        'gold-fade': 'linear-gradient(90deg, transparent, rgba(197,160,89,.6), transparent)',
      },
    },
  },
  plugins: [],
};
