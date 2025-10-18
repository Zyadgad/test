/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        night: '#0B0B0C',
        dusk: '#111111',
        ember: '#FF6A00',
        emberAlt: '#FF7B00',
        mist: '#B9B9C1',
      },
      fontFamily: {
        display: ['"Poppins"', '"Montserrat"', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(255, 122, 0, 0.35)',
      },
      backgroundImage: {
        grid: 'radial-gradient(circle at center, rgba(255, 122, 0, 0.12) 0, rgba(255, 122, 0, 0) 60%)',
      },
    },
  },
  plugins: [],
}

