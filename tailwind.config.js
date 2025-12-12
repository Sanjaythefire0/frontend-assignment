import { fontFamily } from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1F4C6B',
        'primary-soft': '#E5F6FF',
        'bg-gradient-start': '#9dc9f4',
        'bg-gradient-end': '#d5f2ff',
        'option-border': '#e7eef5'
      },
      fontFamily: {
        serif: ['"DM Serif Display"', '"Playfair Display"', ...fontFamily.serif],
        sans: ['"Inter"', ...fontFamily.sans]
      },
      boxShadow: {
        card: '0 18px 60px rgba(31,76,107,0.12)',
        pill: '0 6px 18px rgba(0,0,0,0.08)',
        option: '0 10px 40px rgba(31,76,107,0.06)'
      },
      borderRadius: {
        '4xl': '32px',
        '5xl': '40px'
      },
      transitionTimingFunction: {
        'soft-out': 'cubic-bezier(0.16, 1, 0.3, 1)'
      }
    }
  },
  plugins: []
};

