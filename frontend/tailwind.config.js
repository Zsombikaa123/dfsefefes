/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ps: {
          bg: '#0F171E',
          surface: '#1A242F',
          card: '#232F3E',
          accent: '#00A8E1',
          accentHover: '#22B8F1',
          text: '#FFFFFF',
          muted: '#8197A4',
        },
      },
      fontFamily: {
        sans: ['"Amazon Ember"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
