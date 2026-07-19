import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        card:         '0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1)',
        'card-hover': '0 10px 40px -10px rgba(0,0,0,0.25), 0 2px 6px -2px rgba(0,0,0,0.15)',
        floating:     '0 24px 80px -12px rgba(0,0,0,0.35)',
        glow:         '0 0 30px rgba(99,102,241,0.4)',
        'glow-sm':    '0 0 15px rgba(99,102,241,0.3)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg,#6366f1 0%,#8b5cf6 100%)',
        'gradient-gold':  'linear-gradient(135deg,#f59e0b 0%,#ef4444 100%)',
        'gradient-radial': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
      },
      animation: {
        'fade-in':   'fadeIn 0.35s ease-out both',
        'fade-up':   'fadeUp 0.4s cubic-bezier(0.16,1,0.3,1) both',
        'scale-in':  'scaleIn 0.2s cubic-bezier(0.16,1,0.3,1) both',
        shimmer:     'shimmer 2s linear infinite',
        'float':     'float 4s ease-in-out infinite',
        'pulse-glow':'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:     { from: { opacity: '0' }, to: { opacity: '1' } },
        fadeUp:     { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        scaleIn:    { from: { opacity: '0', transform: 'scale(0.96)' }, to: { opacity: '1', transform: 'scale(1)' } },
        shimmer:    { '0%':{ backgroundPosition: '-1000px 0' }, '100%':{ backgroundPosition: '1000px 0' } },
        float:      { '0%,100%':{ transform: 'translateY(0)' }, '50%':{ transform: 'translateY(-8px)' } },
        pulseGlow:  { '0%,100%':{ boxShadow: '0 0 15px rgba(99,102,241,0.3)' }, '50%':{ boxShadow: '0 0 30px rgba(99,102,241,0.6)' } },
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      screens: { '3xl': '1920px' },
    },
  },
  plugins: [],
};

export default config;