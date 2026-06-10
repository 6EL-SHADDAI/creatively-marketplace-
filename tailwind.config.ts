import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand primaries
        brand: {
          purple:  '#7C3AED',
          'purple-light': '#A78BFA',
          'purple-pale':  '#C4B5FD',
          'purple-bg':    'rgba(124,58,237,0.12)',
          teal:    '#1D9E75',
          'teal-light':   '#2EC090',
          'teal-bg':      'rgba(29,158,117,0.12)',
          amber:   '#F5A623',
          'amber-light':  '#FFB84D',
          'amber-bg':     'rgba(245,166,35,0.10)',
          coral:   '#D85A30',
          'coral-light':  '#E8673A',
          'coral-bg':     'rgba(216,90,48,0.12)',
          pink:    '#C44B97',
          'pink-bg':      'rgba(196,75,151,0.12)',
          navy:    '#185FA5',
        },
        // Urgency / live signals
        urgent:  '#E63535',
        'urgent-bg': 'rgba(230,53,53,0.12)',
        live:    '#2EC090',
        // Surfaces
        surface: {
          DEFAULT: 'rgba(16,16,14,0.85)',
          raised:  '#1A1A17',
          border:  'rgba(255,255,255,0.07)',
          'border-hi': 'rgba(255,255,255,0.12)',
        },
        // Text scale
        ink: {
          primary:   '#F0EFE8',
          secondary: '#A8A7A2',
          tertiary:  '#636360',
          muted:     '#3A3A38',
          ghost:     '#2E2E2B',
        },
        // Canvas
        canvas: {
          DEFAULT: '#080808',
          raised:  '#0A0A09',
          card:    '#101010',
        },
      },
      fontFamily: {
        display: ['Syne', 'system-ui', 'sans-serif'],
        sans:    ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': ['4.5rem',  { lineHeight: '1', letterSpacing: '-0.04em', fontWeight: '800' }],
        'display-lg': ['3.5rem',  { lineHeight: '1', letterSpacing: '-0.04em', fontWeight: '800' }],
        'display-md': ['2.25rem', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-sm': ['1.5rem',  { lineHeight: '1.1',  letterSpacing: '-0.025em', fontWeight: '700' }],
        'label-caps': ['0.6875rem', { lineHeight: '1', letterSpacing: '0.12em', fontWeight: '600' }],
      },
      boxShadow: {
        'glow-purple': '0 0 30px rgba(124,58,237,0.35)',
        'glow-teal':   '0 0 30px rgba(29,158,117,0.3)',
        'glow-sm':     '0 0 12px rgba(83,74,183,0.2)',
        'card':        '0 20px 60px rgba(0,0,0,0.45)',
        'card-hover':  '0 28px 80px rgba(0,0,0,0.6)',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      keyframes: {
        blink: {
          '0%,100%': { opacity: '1' },
          '50%':     { opacity: '0.2' },
        },
        ticker: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        staggerIn: {
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        meshDrift1: {
          '0%':   { transform: 'translateX(-50%) translateY(0) scale(1)' },
          '50%':  { transform: 'translateX(-45%) translateY(40px) scale(1.1)' },
          '100%': { transform: 'translateX(-55%) translateY(-20px) scale(0.95)' },
        },
        pulseRing: {
          '0%':   { transform: 'scale(1)',   opacity: '0.8' },
          '70%':  { transform: 'scale(2.2)', opacity: '0' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
      },
      animation: {
        blink:     'blink 1.2s ease-in-out infinite',
        ticker:    'ticker 35s linear infinite',
        fadeUp:    'fadeUp 0.4s cubic-bezier(0.34,1.2,0.64,1) both',
        pulseRing: 'pulseRing 2s ease-out infinite',
      },
    },
  },
  plugins: [],
}
export default config
