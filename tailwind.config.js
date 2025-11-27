/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#1f7ae0',
          dark: '#0d1b2a',
          light: '#e0edff',
        },
      },
      boxShadow: {
        panel: '0 20px 50px rgba(15, 32, 55, 0.12)',
      },
    },
  },
  plugins: [],
}

