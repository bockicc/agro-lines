/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-blue': {
          900: '#0B2545',
          700: '#13355E',
          600: '#1B4D8C',
          500: '#2C6CB0',
          100: '#E7EEF6',
        },
        'accent-yellow': {
          500: '#F2B705',
          100: '#FDF1CC',
        },
        neutral: {
          900: '#1A1D21',
          700: '#4B5359',
          400: '#9AA3AB',
          100: '#F4F6F8',
        },
        success: {
          600: '#1E8E5A',
        },
        error: {
          600: '#D64545',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Sora', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
