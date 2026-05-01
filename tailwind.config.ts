import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#070912',
          1: '#0c0f1a',
          2: '#121624',
          3: '#1a2032',
        },
        cyan: {
          DEFAULT: '#22d3ee',
          glow: 'rgba(34, 211, 238, 0.32)',
          soft: 'rgba(34, 211, 238, 0.10)',
          border: 'rgba(34, 211, 238, 0.30)',
        },
        violet: {
          DEFAULT: '#a78bfa',
          glow: 'rgba(167, 139, 250, 0.32)',
          soft: 'rgba(167, 139, 250, 0.10)',
        },
        text: {
          DEFAULT: '#eef1f8',
          2: '#8d96aa',
          3: '#4e5869',
        },
        border: {
          DEFAULT: 'rgba(255, 255, 255, 0.08)',
          2: 'rgba(255, 255, 255, 0.14)',
        },
      },
      fontFamily: {
        display: ['var(--font-jakarta)', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #22d3ee 0%, #a78bfa 100%)',
        'gradient-radial': 'radial-gradient(ellipse at top, rgba(34,211,238,0.18), transparent 60%)',
      },
      boxShadow: {
        'glow-cyan': '0 0 32px rgba(34, 211, 238, 0.28)',
        'glow-violet': '0 0 32px rgba(167, 139, 250, 0.28)',
        elev: '0 16px 48px rgba(0,0,0,0.6), 0 4px 14px rgba(0,0,0,0.3)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
