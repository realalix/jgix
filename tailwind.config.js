/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        slate: {
          950: '#020617',
          900: '#0f172a',
          800: '#1e293b',
          700: '#334155',
          600: '#475569',
          400: '#94a3b8',
          300: '#cbd5e1',
        },
        gold: {
          50: '#fefdf4',
          100: '#fffbeb',
          200: '#fef3c7',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        luxury: {
          50: '#fffbf2',
          100: '#fff2d9',
          200: '#ffe3a9',
          300: '#fdcc63',
          400: '#f5aa25',
          500: '#d28708',
          600: '#a66305',
          700: '#7e4b03',
          800: '#593403',
          900: '#3a2300',
        },
        royal: {
          50: '#f5f0ff',
          100: '#e7deff',
          200: '#c8b5ff',
          300: '#a57dff',
          400: '#8b52ff',
          500: '#6e31e6',
          600: '#5727b3',
          700: '#43208b',
          800: '#341962',
          900: '#24103e',
        }
      },
      boxShadow: {
        luxury: '0 24px 90px rgba(218, 165, 32, 0.18)',
        glow: '0 0 80px rgba(251, 191, 36, 0.18)',
      },
      backgroundImage: {
        'luxury-radial': 'radial-gradient(circle at top, rgba(251, 191, 36, 0.2), transparent 35%), radial-gradient(circle at bottom right, rgba(167, 139, 250, 0.18), transparent 30%)',
        'luxury-gradient': 'linear-gradient(135deg, #0f172a 0%, #292f45 45%, #09101f 100%)',
        'royal-sheen': 'radial-gradient(circle at 20% 20%, rgba(174, 78, 255, 0.16), transparent 24%), radial-gradient(circle at 80% 75%, rgba(255, 198, 89, 0.12), transparent 22%)',
      },
      animation: {
        'floating': 'floating 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'fade-in': 'fade-in 0.8s ease-out forwards',
        'shimmer': 'shimmer 3s infinite',
        'luxury-glow': 'luxury-glow 4s ease-in-out infinite',
        'sparkle': 'sparkle 3.2s ease-in-out infinite',
        'glimmer': 'glimmer 4.8s ease-in-out infinite',
      },
      keyframes: {
        floating: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(139, 92, 246, 0.6)' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
        sparkle: {
          '0%, 85%, 100%': { opacity: '0', transform: 'skewX(-20deg) translateX(-100%)' },
          '88%': { opacity: '0.75', transform: 'skewX(-20deg) translateX(40%)' },
          '92%': { opacity: '0.15', transform: 'skewX(-20deg) translateX(120%)' },
        },
        glimmer: {
          '0%, 70%, 100%': { opacity: '0', transform: 'translateY(-50%) scale(0.75)' },
          '75%': { opacity: '0.8', transform: 'translateY(-50%) scale(1.15)' },
        },
        'luxury-glow': {
          '0%, 100%': { opacity: '0.6', boxShadow: '0 0 40px rgba(218, 165, 32, 0.2)' },
          '50%': { opacity: '1', boxShadow: '0 0 60px rgba(218, 165, 32, 0.4)' },
        }
      }
    },
  },
  plugins: [],
};