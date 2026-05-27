/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1a1a18',
        muted: '#6b6a64',
        faint: '#9b9a92',
        line: '#e8e6df',
        surface: '#faf9f5',
        brand: {
          50: '#E6F1FB',
          100: '#B5D4F4',
          200: '#85B7EB',
          400: '#378ADD',
          600: '#185FA5',
          800: '#0C447C',
        },
        ok: { bg: '#EAF3DE', text: '#3B6D11' },
        warn: { bg: '#FAEEDA', text: '#633806' },
        danger: { bg: '#FCEBEB', text: '#A32D2D' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
