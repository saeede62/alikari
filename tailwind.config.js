/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF9F6',
        champagne: '#F7E7CE',
        beige: '#EFE6D8',
        sand: '#E3D7C4',
        charcoal: {
          DEFAULT: '#121212',
          800: '#1B1B1B',
          700: '#242424',
          600: '#2E2E2E',
        },
        olive: {
          DEFAULT: '#4B5320',
          light: '#6B7539',
        },
        copper: {
          DEFAULT: '#B87333',
          light: '#D89A66',
          dark: '#8C5624',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Noto Serif SC"', 'Georgia', 'serif'],
        sans: ['Inter', 'Vazirmatn', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.03em',
      },
      maxWidth: {
        shell: '1400px',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        drawLine: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(26px)' },
          '100%': { opacity: '1', transform: 'none' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1.02)' },
          '100%': { transform: 'scale(1.12)' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        'fade-up': 'fadeUp 1.1s cubic-bezier(0.16, 1, 0.3, 1) both',
        'slow-zoom': 'slowZoom 24s ease-out forwards',
        'spin-slow': 'spinSlow 90s linear infinite',
      },
    },
  },
  plugins: [],
}
