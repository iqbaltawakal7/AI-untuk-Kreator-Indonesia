import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luminary brand palette
        brand: {
          50:  "#f0f0ff",
          100: "#e2e1ff",
          200: "#cbc8ff",
          300: "#aaa5ff",
          400: "#8679ff",
          500: "#6652f7",
          600: "#5230ed",
          700: "#461fd9",
          800: "#3a1ab6",
          900: "#311891",
          950: "#1d0d62",
        },
        accent: {
          50:  "#fdf2ff",
          100: "#f8e3ff",
          200: "#f2c6ff",
          300: "#eb9aff",
          400: "#df5dff",
          500: "#cc2ff5",
          600: "#ae0dd1",
          700: "#9009ab",
          800: "#760b8b",
          900: "#620d71",
          950: "#43004e",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-plus-jakarta)", "sans-serif"],
      },
      backgroundImage: {
        "luminary-gradient": "linear-gradient(135deg, #6652f7 0%, #cc2ff5 100%)",
        "luminary-glow": "radial-gradient(ellipse at top, #6652f720 0%, transparent 70%)",
      },
      animation: {
        "fade-in":        "fadeIn 0.5s ease-in-out both",
        "slide-up":       "slideUp 0.45s ease-out both",
        "slide-in-left":  "slideInLeft 0.4s ease-out both",
        "pulse-slow":     "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shimmer":        "shimmer 2s linear infinite",
        "float":          "float 5s ease-in-out infinite",
        "glow-pulse":     "glowPulse 3s ease-in-out infinite",
        "spin-slow":      "spin 8s linear infinite",
        "card-in":        "cardIn 0.5s ease-out both",
      },
      keyframes: {
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%":   { opacity: "0", transform: "translateX(-16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":       { transform: "translateY(-6px)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%":       { opacity: "0.8", transform: "scale(1.05)" },
        },
        cardIn: {
          "0%":   { opacity: "0", transform: "translateY(12px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
      },
    },
  },
  plugins: [],
};

export default config;
