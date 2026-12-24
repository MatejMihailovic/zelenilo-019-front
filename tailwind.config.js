/** @type {import('tailwindcss').Config} */

import defaultTheme from "tailwindcss/defaultTheme";

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand greens (kept from the original identity, extended into a full scale)
        forest: {
          950: "#0E1A0B",
          900: "#16240F",
          800: "#1F3319",
          700: "#2B4524",
          600: "#3B5C31",
        },
        moss: "#5B7D47",
        lime: {
          DEFAULT: "#AECA59",
          dark: "#8CB139",
          light: "#D5E4A3",
        },
        cream: "#F7F5EE",
        sand: "#ECE7D9",
        ink: "#1A2318",
        muted: "#5C6758",
      },
      fontFamily: {
        sans: ['"Manrope Variable"', ...defaultTheme.fontFamily.sans],
        display: ['"Fraunces Variable"', ...defaultTheme.fontFamily.serif],
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "fade-in": "fade-in 200ms ease-out",
      },
    },
  },
  plugins: [],
};
