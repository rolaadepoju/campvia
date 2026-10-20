/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // Phase 0 subset of COLLEGEPLANNER/02 - Design/Design System.md.
      // Mirrors BRAND_COLORS in @campvia/shared.
      colors: {
        primary: { DEFAULT: "#5147E5", hover: "#4338CA" },
        secondary: "#8A80FF",
        accent: "#19B99A",
        background: { light: "#F7F8FC", dark: "#101525" },
        surface: { light: "#FFFFFF", dark: "#1A2032" },
        ink: {
          DEFAULT: "#182033",
          muted: "#596780",
          inverse: "#F7F9FC",
          "inverse-muted": "#B4BED0",
        },
        line: { light: "#E2E7F0", dark: "#354059" },
      },
    },
  },
  plugins: [],
};
