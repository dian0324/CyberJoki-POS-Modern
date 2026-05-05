import type { Config } from 'tailwindcss'

const withAlpha = (variable: string) => `rgb(var(${variable}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{vue,ts,tsx,js,jsx}'],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1rem', md: '1.5rem', xl: '2rem' },
      screens: { '2xl': '1440px' },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: withAlpha('--color-primary'),
          fg: withAlpha('--color-primary-fg'),
          hover: withAlpha('--color-primary-hover'),
          subtle: withAlpha('--color-primary-subtle'),
        },
        secondary: {
          DEFAULT: withAlpha('--color-secondary'),
          fg: withAlpha('--color-secondary-fg'),
        },
        accent: {
          DEFAULT: withAlpha('--color-accent'),
          fg: withAlpha('--color-accent-fg'),
        },
        success: {
          DEFAULT: withAlpha('--color-success'),
          fg: withAlpha('--color-success-fg'),
          subtle: withAlpha('--color-success-subtle'),
        },
        warning: {
          DEFAULT: withAlpha('--color-warning'),
          fg: withAlpha('--color-warning-fg'),
          subtle: withAlpha('--color-warning-subtle'),
        },
        danger: {
          DEFAULT: withAlpha('--color-danger'),
          fg: withAlpha('--color-danger-fg'),
          subtle: withAlpha('--color-danger-subtle'),
        },
        info: {
          DEFAULT: withAlpha('--color-info'),
          fg: withAlpha('--color-info-fg'),
          subtle: withAlpha('--color-info-subtle'),
        },
        muted: {
          DEFAULT: withAlpha('--color-muted'),
          fg: withAlpha('--color-muted-fg'),
        },
        bg: withAlpha('--color-bg'),
        surface: {
          DEFAULT: withAlpha('--color-surface'),
          2: withAlpha('--color-surface-2'),
          3: withAlpha('--color-surface-3'),
        },
        border: withAlpha('--color-border'),
        ring: withAlpha('--color-ring'),
        text: {
          primary: withAlpha('--color-text-primary'),
          secondary: withAlpha('--color-text-secondary'),
          tertiary: withAlpha('--color-text-tertiary'),
          inverse: withAlpha('--color-text-inverse'),
        },
      },
      fontFamily: {
        sans: [
          'Inter var',
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        display: ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '-0.02em', fontWeight: '700' }],
        h1: ['1.875rem', { lineHeight: '2.25rem', letterSpacing: '-0.02em', fontWeight: '700' }],
        h2: ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.01em', fontWeight: '600' }],
        h3: ['1.25rem', { lineHeight: '1.75rem', letterSpacing: '-0.01em', fontWeight: '600' }],
        subheading: ['1.125rem', { lineHeight: '1.625rem', fontWeight: '500' }],
        body: ['0.875rem', { lineHeight: '1.375rem', fontWeight: '400' }],
        caption: ['0.75rem', { lineHeight: '1.125rem', fontWeight: '400' }],
        label: ['0.75rem', { lineHeight: '1rem', fontWeight: '500', letterSpacing: '0.02em' }],
        button: ['0.875rem', { lineHeight: '1.25rem', fontWeight: '500' }],
      },
      borderRadius: {
        sm: '0.375rem',
        md: '0.625rem',
        lg: '0.875rem',
        xl: '1.25rem',
        '2xl': '1.75rem',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgb(15 23 42 / 0.04)',
        sm: '0 1px 3px 0 rgb(15 23 42 / 0.06), 0 1px 2px -1px rgb(15 23 42 / 0.04)',
        md: '0 4px 8px -2px rgb(15 23 42 / 0.08), 0 2px 4px -2px rgb(15 23 42 / 0.04)',
        lg: '0 12px 20px -6px rgb(15 23 42 / 0.10), 0 4px 8px -4px rgb(15 23 42 / 0.06)',
        xl: '0 24px 40px -12px rgb(15 23 42 / 0.18)',
        glow: '0 0 0 6px rgb(var(--color-primary) / 0.12)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-in': 'fade-in 200ms ease-out',
        'slide-up': 'slide-up 240ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        'pulse-soft': 'pulse-soft 1.6s ease-in-out infinite',
        shimmer: 'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
