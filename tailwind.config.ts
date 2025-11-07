import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}"
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: "#d79f1e",
          goldSoft: "#f0c869"
        }
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(1200px 600px at 50% -20%, rgba(215,159,30,0.25), transparent 70%)"
      },
      boxShadow: {
        glow: "0 0 80px rgba(215,159,30,0.15)"
      }
    }
  },
  plugins: []
} satisfies Config;
