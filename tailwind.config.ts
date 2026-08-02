import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-manrope)", "Inter", "sans-serif"],
      },
      colors: {
        background: "#FAF9F6",
        surface: "#FFFFFF",
        "surface-muted": "#F3F1EC",
        foreground: "#151515",
        muted: "#666666",
        accent: "#B08D57",
        border: "#E8E4DC",
        success: "#2F6F57",
        ink: "#000000",
      },
      borderRadius: {
        button: "14px",
        card: "24px",
        image: "24px",
      },
      boxShadow: {
        premium: "0 24px 70px rgb(21 21 21 / 0.08)",
        soft: "0 18px 50px rgb(21 21 21 / 0.06)",
      },
      maxWidth: {
        container: "1400px",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;