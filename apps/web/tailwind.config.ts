import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366F1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81'
        },
        accent: {
          emerald: '#10B981',
          violet: '#8B5CF6'
        }
      },
      boxShadow: {
        glass: '0 8px 32px rgba(31, 38, 135, 0.25)'
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: [
    plugin(function ({ addUtilities, addComponents, theme }) {
      const glassUtilities = {
        '.glass': {
          background: 'rgba(255,255,255,0.06)',
          boxShadow: theme('boxShadow.glass'),
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.12)'
        },
        '.glass-dark': {
          background: 'rgba(17,25,40,0.55)',
          boxShadow: theme('boxShadow.glass'),
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.08)'
        }
      };
      const components = {
        '.card': {
          borderRadius: '16px',
          padding: '1rem',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))',
          border: '1px solid rgba(255,255,255,0.08)'
        },
        '.btn': {
          borderRadius: '10px',
          padding: '0.6rem 1rem',
          fontWeight: 600
        },
        '.btn-primary': {
          background: theme('colors.primary.600'),
          color: 'white'
        }
      };
      addUtilities(glassUtilities);
      addComponents(components);
    })
  ]
} satisfies Config;
