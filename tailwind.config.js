/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101B43',
          deep: '#0A1230',
          rich: '#142254',
          soft: '#1D2D66',
        },
        gold: {
          DEFAULT: '#D6B66F',
          light: '#EBD59E',
          pale: '#F6E9C9',
          dark: '#B59247',
          bronze: '#8F6F2E',
        },
        ivory: {
          DEFAULT: '#FFF9EF',
          warm: '#FBF2E1',
          cream: '#F5E7CE',
        },
        emerald: {
          royal: '#174F3C',
          deep: '#0E3829',
          soft: '#226B52',
          muted: '#2D7D61',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        arabic: ['"Amiri"', '"Scheherazade New"', 'serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #B59247 0%, #EBD59E 45%, #D6B66F 70%, #9E7C36 100%)',
        'navy-radial': 'radial-gradient(circle at 50% 35%, #1A2B66 0%, #101B43 55%, #080E26 100%)',
        'ivory-radial': 'radial-gradient(circle at 50% 40%, #FFFFFF 0%, #FFF9EF 65%, #F5E8D0 100%)',
      },
      boxShadow: {
        'gold-glow': '0 0 32px rgba(214, 182, 111, 0.25)',
        'gold-card': '0 20px 50px rgba(8, 14, 38, 0.45)',
        'ivory-card': '0 20px 50px rgba(23, 79, 60, 0.10)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'shimmer': 'shimmer 4s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
    },
  },
  plugins: [],
}

