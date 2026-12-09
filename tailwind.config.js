/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07080c",
          900: "#0c0e14",
          800: "#13161f",
          700: "#1b2030",
          600: "#262c3f",
        },
        ember: {
          300: "#ffc46a",
          400: "#ff9e24",
          500: "#f07812",
          600: "#d45f0a",
        },
        mist: {
          100: "#f4f1ea",
          200: "#d8d4cb",
          300: "#a8a49a",
          400: "#7a766e",
        },
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Outfit"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(255, 158, 36, 0.25)",
        soft: "0 20px 50px rgba(0, 0, 0, 0.45)",
      },
      keyframes: {
        "pulse-ring": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.55" },
          "50%": { transform: "scale(1.08)", opacity: "0.25" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 2.8s ease-in-out infinite",
        float: "float 5s ease-in-out infinite",
        "fade-up": "fade-up 0.55s ease-out both",
      },
    },
  },
  plugins: [],
};
