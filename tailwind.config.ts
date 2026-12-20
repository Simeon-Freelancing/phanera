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
        sans: ["var(--font-inter)", "Arial", "Helvetica Neue", "Helvetica", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "Times New Roman", "serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,46,51,.04), 0 8px 24px -12px rgba(15,46,51,.14)",
        lift: "0 2px 4px rgba(15,46,51,.05), 0 18px 40px -16px rgba(15,46,51,.24)",
      },
      maxWidth: {
        site: "1160px",
      },
    },
  },
  plugins: [],
};

export default config;
