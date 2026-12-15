import colors from 'tailwindcss/colors';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Tailwind v2's default "green" became "emerald" in v3; keep the original shades.
        green: colors.emerald,
      },
    },
  },
  plugins: [],
};
