const defaultTheme = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
function withOpacity(variableName) {
  return ({ opacityValue }) => {
    if (opacityValue !== undefined) {
      return `rgba(var(${variableName}), ${opacityValue})`
    }
    return `rgba(var(${variableName}))`
  }
}
module.exports = {
  darkMode: ['class'],
  mode: 'jit',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    screens: { xs: '475px', msm: { max: '639px' }, ...defaultTheme.screens },
    extend: {
      colors: {
        palette: {
          primary: withOpacity('--color-primary'),
          secondary: withOpacity('--color-secondary'),
        },
      },
      textColor: {
        palette: {
          base: withOpacity('--color-text-base'),
          mute: withOpacity('--color-text-muted'),
          side: withOpacity('--color-text-side'),
        },
      },
      backgroundColor: {
        palette: {
          fill: withOpacity('--color-bg'),
          card: withOpacity('--color-bg-side'),
          dark: withOpacity('--color-bg-dark'),
          electronicCategory: 'var(--electronic-category-bgc)',
          electricalCategory: 'var(--electrical-category-bgc)',
          roomCategory: 'var(--room-category-bgc)',
          sportCategory: 'var(--sport-category-bgc)',
          bikeScootyCategory: 'var(--bikeScooty-category-bgc)',
          stationeryCategory: 'var(--stationery-category-bgc)',
          clubCategory: 'var(--club-category-bgc)',
        },
      },
      fontFamily: {
        english: "'Poppins', 'Roboto', 'sans-serif'",
      },
      keyframes: {
        fade: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        dropDown: {
          '0%': { opacity: 0, transform: 'scaleY(0)' },
          '100%': { opacity: 1, transform: 'scaleY(1)' },
        },
        strokeAas: {
          '0%': {
            fill: 'rgba(72,138,20,0)',
            stroke: '#a71b4a',
            strokeDashoffset: '25%',
            strokeDasharray: '0 50%',
            strokeWidth: '1',
          },
          '70%': { fill: 'rgba(72,138,20,0)', stroke: '#a71b4a' },
          '80%': {
            fill: 'rgba(72,138,20,0)',
            stroke: '#a71b4a',
            strokeWidth: '1.5',
          },
          '100%': {
            fill: '#a71b4a',
            stroke: '#a71b4a',
            strokeDashoffset: '-25%',
            strokeDasharray: '50% 0',
            strokeWidth: '1',
          },
        },
        strokePaas: {
          '0%': {
            fill: 'rgba(72,138,20,0)',
            stroke: '#000000',
            strokeDashoffset: '25%',
            strokeDasharray: '0 50%',
            strokeWidth: '1',
          },
          '70%': { fill: 'rgba(72,138,20,0)', stroke: '#000000' },
          '80%': {
            fill: 'rgba(72,138,20,0)',
            stroke: '#000000',
            strokeWidth: '1.5',
          },
          '100%': {
            fill: '#000000',
            stroke: '#000000',
            strokeDashoffset: '-25%',
            strokeDasharray: '50% 0',
            strokeWidth: '1',
          },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        loopScroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      animation: {
        fadeEntering: 'fade 0.3s forwards',
        fadeExit: 'fade 0.3s reverse forwards',
        dropDown: 'dropDown 0.3s forwards',
        dropDownExit: 'dropDown 0.3s reverse forwards',
        aasStroke: 'strokeAas 5s infinite alternate',
        paasStroke: 'strokePaas 5s infinite alternate',
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        loopScroll: 'loopScroll 30s linear infinite',
      },
    },
  },
  plugins: [],
}
