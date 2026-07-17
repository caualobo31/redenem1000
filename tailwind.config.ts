import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#1E3A8A",
        blue: "#2563EB",
        "blue-100": "#DBEAFE",
        gold: "#FBBF24",
        green: "#16A34A",
        bg: "#F8FAFC",
        "bg-alt": "#F1F5F9",
        ink: "#111827",
        "ink-2": "#4B5563",
        border: "#E5E7EB",
      },
      borderRadius: {
        DEFAULT: "16px",
        card: "16px",
      },
      boxShadow: {
        card: "0 4px 20px rgba(17,24,39,.06)",
        "card-md": "0 10px 30px rgba(17,24,39,.09)",
        "card-lg": "0 20px 50px rgba(30,58,138,.15)",
      },
      fontFamily: {
        head: ["var(--font-poppins)", "Inter", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "Arial", "sans-serif"],
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 240ms ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
