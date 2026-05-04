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
        gold: {
          DEFAULT: '#C5A059',
          light: '#D4B87A',
          dark: '#A8863A',
        },
        primary: {
          DEFAULT: '#121212',
          light: '#E8E8E8',
        },
        card: {
          dark: '#1E1E1E',
          light: '#F4F4F4',
        },
        muted: {
          dark: '#BBBBBB',
          light: '#666666',
        },
        border: {
          dark: '#2A2A2A',
          light: '#D7D7D7',
        },
      },
      fontFamily: {
        serif: ['Noto Serif', 'Georgia', 'serif'],
        sans: ['Manrope', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'premium': '0 8px 40px rgba(0,0,0,0.12)',
        'premium-dark': '0 8px 40px rgba(0,0,0,0.45)',
        'gold': '0 0 30px rgba(197,160,89,0.25)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C5A059 0%, #D4B87A 50%, #A8863A 100%)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulse_ring: {
          '0%': { transform: 'scale(1)', opacity: '0.8' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        shimmer: 'shimmer 3s linear infinite',
        pulse_ring: 'pulse_ring 1.8s ease-out infinite',
      },
    },
  },
  plugins: [],
}
