/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E6C964',
          dark: '#B8932C',
        },
        ink: '#111111',
        cream: '#F8F8F8',
        body: '#1F2937',
        muted: '#6B7280',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      maxWidth: {
        'screen-xl': '1280px',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #E6C964 50%, #B8932C 100%)',
        'dark-overlay': 'linear-gradient(180deg, rgba(17,17,17,0.55) 0%, rgba(17,17,17,0.75) 100%)',
      },
      boxShadow: {
        gold: '0 8px 30px -8px rgba(212,175,55,0.45)',
        luxe: '0 25px 50px -12px rgba(17,17,17,0.25)',
      },
      animation: {
        float: 'float 3.5s ease-in-out infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        ripple: 'ripple 0.6s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: 0.6 },
          '100%': { transform: 'scale(2.5)', opacity: 0 },
        },
      },
    },
  },
  plugins: [],
}
