/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        mtro: {
          navy: '#0C1C62',
          orange: '#FF5E33',
          light: '#E4F4FF',
          dark: '#020617',
          gray: '#1F2933',
        },
      },
      fontFamily: {
        display: ['system-ui', 'sans-serif'],
        body: ['system-ui', 'sans-serif'],
      },
      boxShadow: {
        podium: '0 18px 45px rgba(0,0,0,0.45)',
      },
      backgroundImage: {
        'mtro-hero': 'linear-gradient(180deg, #0C1C62 0%, #0B5C78 50%, #02101F 100%)',
        'mtro-card': 'linear-gradient(145deg, rgba(12,28,98,0.95), rgba(11,92,120,0.9))',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};
