import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF8F3",
        sage: {
          DEFAULT: "#DCE8DC",
          light: "#EDF3ED",
          deep: "#B9D0BB",
        },
        forest: {
          DEFAULT: "#345747",
          dark: "#26423A",
          soft: "#5B7D6C",
        },
        peach: {
          DEFAULT: "#F1D8C5",
          light: "#F8E9DD",
          deep: "#E6B999",
        },
        charcoal: {
          DEFAULT: "#292D29",
          soft: "#4A504A",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(52, 87, 71, 0.22)",
        lift: "0 18px 50px -16px rgba(52, 87, 71, 0.32)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(var(--r, 0deg))" },
          "50%": { transform: "translateY(-8px) rotate(var(--r, 0deg))" },
        },
        wave: {
          "0%, 60%, 100%": { transform: "rotate(0deg)" },
          "10%, 30%": { transform: "rotate(14deg)" },
          "20%": { transform: "rotate(-8deg)" },
          "40%": { transform: "rotate(-4deg)" },
          "50%": { transform: "rotate(10deg)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        wave: "wave 2.4s ease-in-out 1s 1",
      },
    },
  },
  plugins: [],
};

export default config;
