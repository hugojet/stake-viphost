/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'stake-dark': '#0f1923',
        'stake-darker': '#0a1219',
        'stake-card': '#1a2634',
        'stake-border': '#243447',
        'stake-green': '#00e676',
        'stake-green-light': '#1fff6e',
        'stake-green-dim': '#00b859',
      },
      fontFamily: {
        sans: ['Inter', 'Space Grotesk', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at 50% 0%, rgba(0,230,118,0.15) 0%, rgba(15,25,35,0) 70%)',
        'card-gradient': 'linear-gradient(135deg, rgba(26,38,52,0.8) 0%, rgba(15,25,35,0.9) 100%)',
        'green-glow': 'radial-gradient(ellipse at center, rgba(0,230,118,0.3) 0%, transparent 70%)',
      },
      boxShadow: {
        'green-glow': '0 0 30px rgba(0,230,118,0.4)',
        'green-glow-sm': '0 0 15px rgba(0,230,118,0.2)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
      },
      animation: {
        'pulse-green': 'pulseGreen 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
      },
      keyframes: {
        pulseGreen: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0,230,118,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(0,230,118,0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}
