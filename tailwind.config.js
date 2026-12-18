/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Noir chaud, façon salle obscure — pas le noir bleuté des plateformes.
        night: {
          950: "#0c0b0a",
          900: "#141210",
          850: "#1a1815",
          800: "#221f1b",
          700: "#2e2a25",
          600: "#3f3a33",
        },
        // Texte crème, comme le papier d'un programme de cinéma.
        cream: {
          DEFAULT: "#f1e9d8",
          dim: "#cbc2b0",
          mute: "#958c7e",
          faint: "#5f594f",
        },
        // Accent unique : l'ampoule d'une marquise de cinéma.
        marquee: {
          DEFAULT: "#ffb43d",
          soft: "#ffd08a",
          deep: "#e8901a",
        },
      },
      fontFamily: {
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ['"Inter Tight"', "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slow-zoom": {
          "0%": { transform: "scale(1.06)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 1.2s ease-out both",
        "slow-zoom": "slow-zoom 16s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};
