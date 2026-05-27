import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#0F172A",
        ocean: "#1E3A5F",
        gold: "#D4AF37",
        ivory: "#FFFFFF"
      },
      boxShadow: {
        premium: "0 24px 80px rgba(15, 23, 42, 0.18)",
        glow: "0 22px 70px rgba(212, 175, 55, 0.22)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
