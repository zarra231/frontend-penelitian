/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0F2A56",
          dark: "#0A1D3D",
        },
        royal: {
          DEFAULT: "#1D4ED8",
          dark: "#1E40AF",
          soft: "#EBF2FC",
        },
        ocean: {
          DEFAULT: "#2563EB",
          light: "#3B82F6",
        },
        gold: {
          uika: "#D4A24C",
          soft: "#F5E6C4",
        },
        iceCanvas: "#F0F5FC",
        softBlue: "#EBF2FC",
        tableHeader: "#EBF2FC",
        rowHover: "#F6F9FE",
        borderSoft: "#D6E3F3",
        borderMuted: "#E2ECF8",
        inputBorder: "#CBD5E1",
        success: {
          DEFAULT: "#15803D",
          dark: "#166534",
          soft: "#DCFCE7",
          border: "#BBF7D0",
        },
        warning: {
          DEFAULT: "#EA580C",
          dark: "#C2410C",
          soft: "#FFEDD5",
          border: "#FED7AA",
        },
        danger: {
          DEFAULT: "#DC2626",
          dark: "#B91C1C",
          soft: "#FEE2E2",
          border: "#FECACA",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        sidebar: "0 8px 24px -6px rgba(10, 29, 61, 0.28)",
        card: "0 1px 3px rgba(15, 42, 86, 0.05), 0 1px 2px rgba(15, 42, 86, 0.03)",
      },
    },
  },
  plugins: [],
};
