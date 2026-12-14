/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FBF3FD',
          100: '#F6E5FA',
          200: '#EDC8F4',
          300: '#DE9BEC',
          400: '#C86BE0',
          500: '#A000BD',
          600: '#8A17A4',
          700: '#75008F',
          800: '#5A0A6E',
          900: '#3D0A4C',
          950: '#2A0635',
        },
        magenta: {
          400: '#F04BCB',
          500: '#E000B5',
          600: '#B80096',
        },
        gold: {
          50: '#FEFAE8',
          100: '#FDF4C4',
          200: '#FBEA8F',
          300: '#FADC55',
          400: '#F5C900',
          500: '#D9A800',
          600: '#A87F00',
        },
        charcoal: {
          500: '#4A3F55',
          600: '#3A2F45',
          700: '#241B2B',
          800: '#1D1523',
          900: '#17121B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Cairo', 'system-ui', 'sans-serif'],
        arabic: ['Cairo', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'Cairo', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -6px rgba(23, 18, 27, 0.12)',
        'card-hover': '0 16px 40px -12px rgba(117, 0, 143, 0.28)',
        gold: '0 10px 30px -8px rgba(245, 201, 0, 0.5)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #17121B 0%, #3D0A4C 45%, #75008F 100%)',
        'brand-gradient': 'linear-gradient(135deg, #75008F 0%, #A000BD 55%, #E000B5 100%)',
        'gold-gradient': 'linear-gradient(135deg, #F5C900 0%, #FADC55 100%)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
};
