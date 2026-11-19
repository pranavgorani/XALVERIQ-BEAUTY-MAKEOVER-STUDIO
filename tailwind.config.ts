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
        cream: {
          50: "#FAF9F6",
          100: "#F6F3EC",
          200: "#EFEAE0",
          300: "#E4DCD0",
        },
        blush: {
          50: "#FCF7F5",
          100: "#F7ECE7",
          200: "#EEDAD2",
          300: "#E1C5BA",
        },
        terracotta: {
          100: "#F4DDD4",
          300: "#D99B85",
          500: "#B8664E",
          600: "#A3543D",
          700: "#86412E",
        },
        gold: {
          300: "#DFC39C",
          400: "#CCA97C",
          500: "#B89464",
          600: "#9E7B4C",
        },
        espresso: {
          700: "#4B3D37",
          800: "#362C27",
          900: "#241D1A",
          950: "#181311",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jost)", "Inter", "sans-serif"],
      },
      letterSpacing: {
        luxury: "0.22em",
        wideeyebrow: "0.28em",
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-in-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
