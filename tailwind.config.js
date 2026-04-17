/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        rubs: {
          cream: '#FAF8FF',       // was #F9F5EF
          warm:  '#EDE8F5',       // was #E8DDD0
          brown: '#4C1D95',       // was #3D2B1F  (deep purple, replaces brown)
          rust:  '#7C3AED',       // was #C05A2A  (vivid purple, replaces rust)
          gold:  '#A78BFA',       // was #C9963F  (soft lavender, replaces gold)
          muted: '#9C8EC1',       // was #8A7060  (muted purple)
        },
      },
    },
  },
  plugins: [],
};
