// Tailwind v4 reads theme configuration from app/globals.css via @theme.
// This file exists for IDE tooling compatibility and documents the brand tokens.
// See: https://tailwindcss.com/docs/v4-upgrade#removed-tailwind-config-js

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF6B35",   // neon koi orange
        secondary: "#FFD23F", // test kit yellow
        accent: "#EE4266",    // ammonia spike red
        background: "#0A1628", // abyssal navy
        foreground: "#F0F4F8", // crisp oxygen white
      },
      fontFamily: {
        heading: ["var(--font-space-mono)", "monospace"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
