/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // SOMCES Brand — from logo (2 colors only)
        brand: {
          indigo: '#4A3AAB',       // Primary: "SOM" + house icon purple-blue
          'indigo-50':  '#EEEBF9',
          'indigo-100': '#D8D1F1',
          'indigo-200': '#B4A7E3',
          'indigo-300': '#8E7DD1',
          'indigo-400': '#6B57BE',
          'indigo-500': '#4A3AAB',
          'indigo-600': '#3B2E8C',
          'indigo-700': '#2D2370',
          'indigo-800': '#1F1854',
          'indigo-900': '#120E38',
          cyan: '#3BC9D3',         // Secondary: "CES" cyan/turquoise
          'cyan-50':  '#E6FAFB',
          'cyan-100': '#C5F3F6',
          'cyan-200': '#8EE6EC',
          'cyan-300': '#5CD7DE',
          'cyan-400': '#3BC9D3',
          'cyan-500': '#21AAB4',
          'cyan-600': '#178A93',
          'cyan-700': '#126B72',
          'cyan-800': '#0C4B52',
          'cyan-900': '#062E33',
        },
        ink: {
          DEFAULT: '#0B0D2A',
          soft: '#1A1E3F',
          muted: '#5A6080',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          alt: '#F5F6FB',
          dark: '#0A0B1E',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient':
          'linear-gradient(135deg, #4A3AAB 0%, #3BC9D3 100%)',
      },
      boxShadow: {
        soft: '0 1px 3px 0 rgba(10,13,46,0.08), 0 1px 2px -1px rgba(10,13,46,0.08)',
        card: '0 4px 20px -2px rgba(10,13,46,0.08), 0 2px 8px -2px rgba(10,13,46,0.06)',
        glow: '0 0 20px rgba(74,58,171,0.15)',
      },
    },
  },
  plugins: [],
}
