import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#0F2419",
          deep: "#091710",
          mid: "#173526",
          light: "#234936",
        },
        gold: {
          DEFAULT: "#D4AF37",
          champagne: "#E6C775",
          muted: "#B8973D",
        },
        ivory: {
          DEFAULT: "#F8F5EE",
          warm: "#EFE9DC",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
