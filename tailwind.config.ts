import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1360px",
      },
    },
    extend: {
      colors: {
        stone: {
          50: "#FAF9F6",
          100: "#F6F4EF",
          200: "#EAE5DC",
          300: "#DDD7CC",
          400: "#B8B0A2",
          500: "#8B8478",
          600: "#5A5853",
          700: "#3E3D39",
          800: "#262522",
          900: "#181816",
        },
        terracotta: {
          DEFAULT: "#A85A3A",
          hover: "#8C472B",
          light: "#F4E8E1",
          muted: "#C47D5E",
        },
      },
      fontFamily: {
        serif: ["var(--font-libre-caslon)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        architectural: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
