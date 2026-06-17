import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./config/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Gold scale — the primary luxury accent.
        brand: {
          50: "#fbf8ef",
          100: "#f6edcf",
          200: "#eedaa0",
          300: "#e4c266",
          400: "#dcae3f",
          500: "#c9962a",
          600: "#b07d20",
          700: "#8c601d",
          800: "#744e1f",
          900: "#63421f",
          950: "#39230e",
        },
        // Black / charcoal scale.
        noir: {
          DEFAULT: "#0c0c0d",
          50: "#f6f6f6",
          800: "#1a1a1c",
          900: "#121214",
          950: "#0a0a0b",
        },
        accent: {
          50: "#fbf8ef",
          100: "#f6edcf",
          500: "#c9962a",
          600: "#b07d20",
          700: "#8c601d",
        },
        ink: {
          DEFAULT: "#14130f",
          soft: "#5b554a",
        },
        cream: "#fbf9f4",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(12, 12, 13, 0.25)",
        card: "0 4px 24px -8px rgba(12, 12, 13, 0.18)",
        gold: "0 8px 30px -10px rgba(201, 150, 42, 0.45)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "fade-in": "fade-in 0.8s ease-out both",
        shimmer: "shimmer 6s linear infinite",
        float: "float 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
