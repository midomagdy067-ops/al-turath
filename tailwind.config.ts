import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#12100e",
        ink2: "#1b1815",
        brass: "#c9a227",
        brasssoft: "#8f7a3f",
        ivory: "#ede6d6",
        ivorydim: "#a89f8c",
        oxblood: "#5a1f1f",
        sage: "#4b5d46",
        hairline: "rgba(201,162,39,0.28)",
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
