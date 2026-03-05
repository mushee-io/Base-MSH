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
          50: "#fbfcff",
          100: "#f6f8ff",
          200: "#eef3ff",
          300: "#e5eeff",
          400: "#d6e4ff",
          500: "#c7d8ff",
        },
        baseblue: {
          50: "#eef6ff",
          100: "#d9ebff",
          200: "#b6d6ff",
          300: "#86b8ff",
          400: "#4d8fff",
          500: "#2f6fff",
          600: "#1f55ee",
          700: "#1b43c2",
          800: "#183aa0",
          900: "#162f7e"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(15, 55, 120, 0.12)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      backdropBlur: {
        glass: "18px",
      }
    },
  },
  plugins: [],
};

export default config;
