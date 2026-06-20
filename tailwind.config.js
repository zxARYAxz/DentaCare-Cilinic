/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: '#0B6E6E',
          dark: '#085656',
          light: '#0E8888',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#D4BC6E',
          dark: '#A8893A',
        },
        clinic: {
          gray: '#F5F5F5',
          card: '#FAFAFA',
          text: '#333333',
          muted: '#666666',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        persian: ['Vazirmatn', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px rgba(11, 110, 110, 0.08)',
        soft: '0 2px 12px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
};
