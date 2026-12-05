import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // The original site switches to its mobile layout at max-width: 860px,
      // so `md:` means "desktop layout" (861px and up).
      screens: { md: '861px' },
      colors: {
        bg: '#050505',
        bg2: '#111111',
        accent: '#FF6A00',
        mute: '#A0A0A0',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Exo 2"', 'Inter', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(2.6rem,7vw,5.6rem)', { lineHeight: '1' }],
        band: ['clamp(1.7rem,3.6vw,3rem)', { lineHeight: '1.05' }],
        foot: ['clamp(1.6rem,4vw,3rem)', { lineHeight: '1.05' }],
      },
      keyframes: {
        loadPulse: {
          to: { color: '#FF6A00', textShadow: '0 0 30px #FF6A00' },
        },
        slIn: {
          from: { opacity: '0', transform: 'translateY(20px) scale(.6)' },
          to: { opacity: '1', transform: 'none' },
        },
        slPulse: {
          '0%': { transform: 'scale(1)', opacity: '.6' },
          '70%, 100%': { transform: 'scale(1.5)', opacity: '0' },
        },
      },
      animation: {
        'load-pulse': 'loadPulse 1s infinite alternate',
        // `backwards` (not `both`) so the hover transform still works after the intro.
        'sl-in': 'slIn .6s backwards',
        'sl-pulse': 'slPulse 2.4s infinite',
      },
    },
  },
  plugins: [],
};

export default config;
