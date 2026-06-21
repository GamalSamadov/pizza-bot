import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Bitta iliq aksent rang (pizza uchun) — qolgani oq va kulrang
        brand: {
          DEFAULT: "#FF5126",
          dark: "#E8431B",
          soft: "#FFF1ED",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px rgba(0, 0, 0, 0.04)",
        bar: "0 -4px 24px rgba(0, 0, 0, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
