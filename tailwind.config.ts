import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F2E33",
        teal: {
          DEFAULT: "#1B6F68",
          light: "#3FA597",
        },
        ochre: "#D9822B",
        sand: {
          DEFAULT: "#F6F1E9",
          dark: "#EDE4D6",
        },
        muted: "#5A6B6D",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica Neue", "Helvetica", "sans-serif"],
        serif: ["Georgia", "Times New Roman", "serif"],
      },
      maxWidth: {
        site: "1160px",
      },
    },
  },
  plugins: [],
};

export default config;
