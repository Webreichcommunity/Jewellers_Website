/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        velvet: {
          50: '#f9f5ef',
          100: '#f2e7d6',
          200: '#e6cfaf',
          300: '#d3ac7d',
          400: '#bb8459',
          500: '#9b6140',
          600: '#7a4731',
          700: '#5c3326',
          800: '#3f221c',
          900: '#231311',
        },
      },
      boxShadow: {
        luxury: '0 28px 90px -34px rgba(35, 19, 17, 0.48)',
        panel: '0 16px 42px -28px rgba(25, 14, 12, 0.55)',
      },
      animation: {
        shimmer: 'shimmer 4s linear infinite',
        drift: 'drift 12s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 24s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -14px, 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
