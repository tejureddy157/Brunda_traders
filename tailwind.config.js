/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary — Deep Emerald (trust, agriculture, freshness)
        brand: {
          950: '#031B12',
          900: '#062E1E',
          800: '#0A4A30',
          700: '#0E6644',
          600: '#128459',
          500: '#16A34A',
          400: '#22C55E',
          300: '#4ADE80',
          200: '#86EFAC',
          100: '#BBF7D0',
          50: '#EFFDF5',
        },
        // Secondary — Saffron Gold (premium, warmth, harvest)
        gold: {
          950: '#2D1A00',
          900: '#422B00',
          800: '#5C3D00',
          700: '#7A5200',
          600: '#996800',
          500: '#C9810A',
          400: '#E0A028',
          300: '#F0BF4D',
          200: '#F7D98A',
          100: '#FBEDC4',
          50: '#FEF8EC',
        },
        // Accent — Terracotta (earth, clay, tradition)
        terracotta: {
          950: '#3D1A14',
          900: '#5C2820',
          800: '#7A3A2E',
          700: '#9C4E3E',
          600: '#B8655A',
          500: '#D48074',
          400: '#E29C92',
          300: '#EDBFB7',
          200: '#F4DDD8',
          100: '#FAEDEA',
          50: '#FDF7F5',
        },
        // Neutral — Warm Ivory (base, warmth)
        ivory: {
          900: '#3D3830',
          800: '#524B40',
          700: '#675E50',
          600: '#7C7260',
          500: '#918770',
          400: '#A69C88',
          300: '#BBB198',
          200: '#D0C6B0',
          100: '#E5DCD0',
          50: '#FAF7F2',
        },
        // Neutral — Cool Stone (text, surfaces)
        stone: {
          950: '#1C1917',
          900: '#292524',
          800: '#44403C',
          700: '#57534E',
          600: '#78716C',
          500: '#A8A29E',
          400: '#D6D3D1',
          300: '#E7E5E4',
          200: '#F5F5F4',
          100: '#FAFAF9',
          50: '#FDFDFC',
        },
        // Semantic Colors
        success: {
          600: '#0D5C3B',
          500: '#0F7B52',
          400: '#2DAA76',
        },
        warning: {
          600: '#A65C00',
          500: '#D47B0A',
          400: '#EDA03D',
        },
        error: {
          600: '#A81B1B',
          500: '#C53030',
          400: '#E53E3E',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
