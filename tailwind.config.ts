import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        ink2: "rgb(var(--color-ink-raised) / <alpha-value>)",
        brass: "rgb(var(--color-brass) / <alpha-value>)",
        brasssoft: "rgb(var(--color-brass-soft) / <alpha-value>)",
        ivory: "rgb(var(--color-ivory) / <alpha-value>)",
        ivorydim: "rgb(var(--color-ivory-dim) / <alpha-value>)",
        oxblood: "rgb(var(--color-oxblood) / <alpha-value>)",
        sage: "rgb(var(--color-sage) / <alpha-value>)",
        hairline: "rgb(var(--color-hairline) / <alpha-value>)",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "serif"],
        serifAr: ["var(--font-amiri)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        sansAr: ["var(--font-noto-arabic)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
