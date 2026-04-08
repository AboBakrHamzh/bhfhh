import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-geist)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-cairo)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      colors: {
        bg: {
          DEFAULT: '#0a0a0a',
          secondary: '#111111',
          tertiary: '#1a1a1a',
        },
        text: {
          DEFAULT: '#f0ede8',
          secondary: '#8a8680',
          tertiary: '#4a4845',
        },
        accent: {
          DEFAULT: '#c8a97e',
          light: '#e2c9a0',
          dark: '#9a7a52',
        },
        border: {
          DEFAULT: 'rgba(240,237,232,0.08)',
          hover: 'rgba(240,237,232,0.15)',
        },
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      fontSize: {
        'display': ['clamp(3rem,8vw,7rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'hero-sm': ['clamp(1.5rem,3vw,2rem)', { lineHeight: '1.3' }],
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'expo-in': 'cubic-bezier(0.7, 0, 0.84, 0)',
      },
    },
  },
  plugins: [],
};

export default config;
