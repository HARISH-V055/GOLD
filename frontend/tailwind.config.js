/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          gold: '#D4AF37',
          black: '#0F172A',
          white: '#FFFFFF',
          // Extended palette
          'gold-light': '#E8C547',
          'gold-dark': '#B8941D',
          'black-light': '#1E2847',
          'black-lighter': '#2D3E56',
          'gray-luxury': '#F5F5F5',
        },
        premium: {
          dark: '#1a1a1a',
          light: '#f8f8f8',
        },
        gold: {
          50: '#fffef7',
          100: '#fffcee',
          200: '#fff8d6',
          300: '#fff2b8',
          400: '#ffe88a',
          500: '#ffd700',
          600: '#e6c200',
          700: '#ccad00',
          800: '#b39900',
          900: '#998500',
        },
      },
      fontFamily: {
        'serif': ['Playfair Display', 'Georgia', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(212, 175, 55, 0.15)',
        'glow-lg': '0 0 30px rgba(212, 175, 55, 0.25)',
        'card': '0 8px 32px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 20px 40px rgba(0, 0, 0, 0.15)',
        'luxury': '0 10px 40px rgba(0, 0, 0, 0.1), 0 0 20px rgba(212, 175, 55, 0.1)',
        'inner-glow': 'inset 0 0 20px rgba(212, 175, 55, 0.05)',
        'premium-card': '0 8px 32px rgba(0, 0, 0, 0.08), 0 0 24px rgba(212, 175, 55, 0.12), inset 0 0 20px rgba(212, 175, 55, 0.03)',
        'premium-card-hover': '0 20px 48px rgba(0, 0, 0, 0.12), 0 0 32px rgba(212, 175, 55, 0.18), inset 0 0 24px rgba(212, 175, 55, 0.05)',
        'metallic': '0 4px 12px rgba(212, 175, 55, 0.2), 0 8px 24px rgba(0, 0, 0, 0.1)',
      },
      backdropFilter: {
        'md': 'blur(12px)',
        'lg': 'blur(20px)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulse-subtle 2s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2.5s ease-in-out infinite',
      },
      keyframes: {
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(8px)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.9' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.15)' },
          '50%': { boxShadow: '0 0 30px rgba(212, 175, 55, 0.25)' },
        }
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #D4AF37 0%, #E8C547 100%)',
        'gradient-dark': 'linear-gradient(135deg, #0F172A 0%, #1E2847 100%)',
        'gradient-gold-subtle': 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(232, 197, 71, 0.05) 100%)',
        'gradient-metallic': 'linear-gradient(135deg, rgba(212, 175, 55, 0.15) 0%, rgba(232, 197, 71, 0.08) 50%, rgba(212, 175, 55, 0.1) 100%)',
      }
    },
  },
  plugins: [],
}




