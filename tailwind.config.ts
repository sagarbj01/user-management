import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Syne", "sans-serif"],
      },
      colors: {
        bg: "#0a0a0f",
        surface: {
          DEFAULT: "#111118",
          2: "#1a1a25",
          3: "#22222f",
        },
        accent: {
          DEFAULT: "#6c63ff",
          hover: "#8078ff",
          glow: "rgba(108,99,255,0.25)",
        },
        border: {
          DEFAULT: "rgba(255,255,255,0.07)",
          hover: "rgba(255,255,255,0.15)",
        },
        txt: {
          primary: "#f0f0f8",
          secondary: "#8888aa",
          muted: "#55556a",
        },
        admin: {
          DEFAULT: "#a78bfa",
          bg: "rgba(167,139,250,0.12)",
        },
        user: {
          DEFAULT: "#38bdf8",
          bg: "rgba(56,189,248,0.1)",
        },
      },
      backgroundImage: {
        "page-gradient":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(108,99,255,0.15), transparent), radial-gradient(ellipse 50% 30% at 80% 80%, rgba(56,189,248,0.05), transparent)",
      },
      boxShadow: {
        accent: "0 0 20px rgba(108,99,255,0.25)",
        "accent-lg": "0 0 30px rgba(108,99,255,0.4)",
        modal: "0 24px 80px rgba(0,0,0,0.5)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        spin: {
          to: { transform: "rotate(360deg)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        modalIn: {
          from: { transform: "scale(0.92) translateY(8px)", opacity: "0" },
          to: { transform: "scale(1) translateY(0)", opacity: "1" },
        },
      },
      animation: {
        shimmer: "shimmer 1.4s infinite",
        "modal-in": "modalIn 0.2s cubic-bezier(0.34,1.56,0.64,1)",
        "fade-in": "fadeIn 0.15s ease",
      },
    },
  },
  plugins: [],
};

export default config;
