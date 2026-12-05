import type { Config } from "tailwindcss";

/** Colors are driven by CSS variables (RGB triplets) in globals.css, shadcn/ui style. */
const withAlpha = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: withAlpha("background"),
        foreground: withAlpha("foreground"),
        card: { DEFAULT: withAlpha("card"), foreground: withAlpha("card-foreground") },
        primary: {
          DEFAULT: withAlpha("primary"),
          hover: withAlpha("primary-hover"),
          foreground: withAlpha("primary-foreground"),
        },
        secondary: { DEFAULT: withAlpha("secondary"), foreground: withAlpha("foreground") },
        muted: { DEFAULT: withAlpha("muted"), foreground: withAlpha("muted-foreground") },
        border: withAlpha("border"),
        input: withAlpha("input"),
        ring: withAlpha("ring"),
        success: { DEFAULT: withAlpha("success"), foreground: withAlpha("success-foreground") },
        destructive: { DEFAULT: withAlpha("destructive"), foreground: withAlpha("primary-foreground") },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        card: "0 1px 2px rgba(0, 0, 0, 0.04)",
        pop: "0 4px 16px rgba(0, 0, 0, 0.12)",
      },
      keyframes: {
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "fade-out": { from: { opacity: "1" }, to: { opacity: "0" } },
        "slide-up": { from: { transform: "translateY(100%)" }, to: { transform: "translateY(0)" } },
        "slide-down": { from: { transform: "translateY(0)" }, to: { transform: "translateY(100%)" } },
        "slide-in-right": { from: { transform: "translateX(100%)" }, to: { transform: "translateX(0)" } },
        "slide-out-right": { from: { transform: "translateX(0)" }, to: { transform: "translateX(100%)" } },
        "pop-in": { from: { opacity: "0", transform: "scale(0.97)" }, to: { opacity: "1", transform: "scale(1)" } },
      },
      animation: {
        "fade-in": "fade-in 150ms ease-out",
        "fade-out": "fade-out 120ms ease-in",
        "slide-up": "slide-up 200ms ease-out",
        "slide-down": "slide-down 160ms ease-in",
        "slide-in-right": "slide-in-right 200ms ease-out",
        "slide-out-right": "slide-out-right 160ms ease-in",
        "pop-in": "pop-in 140ms ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
