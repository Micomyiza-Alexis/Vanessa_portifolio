/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        matte: '#0F0F0F',
        surface: '#1A1A1A',
        panel: '#202020',
        line: 'rgba(255,255,255,0.08)',
        soft: '#B3B3B3',
        accent: '#A855F7',
        electric: '#3B82F6',
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        display: ['Bebas Neue', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 20px 80px rgba(0, 0, 0, 0.45)',
        accent: '0 0 0 1px rgba(168, 85, 247, 0.18), 0 24px 70px rgba(168, 85, 247, 0.18)',
      },
      backgroundImage: {
        'radial-soft': 'radial-gradient(circle at top left, rgba(168, 85, 247, 0.18), transparent 36%), radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.12), transparent 28%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-14px) translateX(8px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        shimmer: 'shimmer 10s linear infinite',
      },
    },
  },
  plugins: [],
};