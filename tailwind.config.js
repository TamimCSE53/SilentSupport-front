// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#818cf8',
        'accent-glow': 'rgba(129,140,248,0.4)',
        'bg-dark': '#03040b',
        glass: 'rgba(255,255,255,0.03)',
        border: 'rgba(255,255,255,0.08)',
        danger: '#f87171',
        'text-dim': '#94a3b8',
      },
      fontFamily: {
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      backdropBlur: {
        '40': '40px',
      },
      keyframes: {
        float1: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(50px, 30px) scale(1.1)' },
        },
        float2: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(-40px, -30px) scale(1.2)' },
        },
        shimmer: {
          '0%': { left: '-100%' },
          '30%, 100%': { left: '150%' },
        },
      },
      animation: {
        float1: 'float1 15s infinite alternate ease-in-out',
        float2: 'float2 20s infinite alternate ease-in-out',
      },
    },
  },
};