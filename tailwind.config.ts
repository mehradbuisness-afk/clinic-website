import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-playfair)", "serif"],
      },
      colors: {
        brand: {
          gold: "#C9A96E",
          cream: "#F5EDE0",
          rose: "#8B5E52",
          dark: "#1A1A2E",
          light: "#FAFAF8",
        },
      },
    },
  },
  plugins: [],
};
export default config;
