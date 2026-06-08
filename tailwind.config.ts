import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'val-red': '#FF4655',
        'val-bg': '#0D0D0D',
        'val-elevated': '#151515',
        'val-white': '#FFFBF5',
        'val-muted': '#6B7280',
      },
      fontFamily: {
        heading: ['Russo One', 'sans-serif'],
        body: ['Chakra Petch', 'sans-serif'],
      },
      keyframes: {
        bounceY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(6px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 70, 85, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(255, 70, 85, 0.8)' },
        },
        scanMove: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
      animation: {
        'bounce-y': 'bounceY 1.5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'scan-move': 'scanMove 4s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
