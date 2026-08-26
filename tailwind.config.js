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
        cravio: {
          bg: '#FAF7F2',
          card: '#FFFFFF',
          darkBg: '#121110',
          darkCard: '#1C1A17',
          darkSurface: '#25221E',
          accent: '#E05A2B',
          accentHover: '#C8481A',
          accentLight: '#FDF2EC',
          gold: '#D4AF37',
          goldLight: '#FBF5E5',
          cream: '#F4EFE6',
          charcoal: '#1A1816',
          muted: '#78736B',
          mutedLight: '#A39E93',
          border: '#E8E3DA',
          borderDark: '#2E2A25',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'cravio-sm': '0 2px 8px rgba(18, 17, 16, 0.04)',
        'cravio': '0 8px 30px rgba(18, 17, 16, 0.08)',
        'cravio-hover': '0 20px 40px rgba(18, 17, 16, 0.12)',
        'cravio-dark': '0 8px 30px rgba(0, 0, 0, 0.4)',
        'glow': '0 0 25px rgba(224, 90, 43, 0.25)',
      },
      keyframes: {
        'pulse-subtle': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.7 },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      },
      animation: {
        'pulse-subtle': 'pulse-subtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
