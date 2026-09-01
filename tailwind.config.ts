import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Light palette - Impeccable inspired */
        canvas: "#FAFAF8",
        canvasLine: "#E8E6E0",
        ink: "#1A1816",
        muted: "#6B6460",
        surface: "#FFFFFF",
        trigger: "#B8860B",
        triggerSoft: "#E6D5B0",
        action: "#B8860B",
        actionSoft: "#E6D5B0",
        /* Dark palette - Deep black with gold accents */
        "dark-canvas": "#0A0B0F",
        "dark-surface": "#131318",
        "dark-line": "#1F1F26",
        "dark-ink": "#F5F5F3",
        "dark-muted": "#A8A39D",
        "dark-actionSoft": "#3D3318",
        "dark-triggerSoft": "#3D3318",
      },
      fontFamily: {
        display: ["var(--font-jakarta)", "ui-sans-serif", "system-ui"],
        body: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular"],
      },
      maxWidth: {
        content: "72rem",
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-reverse": "marquee-reverse 28s linear infinite",
        "glow-pulse": "glow-pulse 6s ease-in-out infinite",
        breathe: "breathe 2.8s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.08)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.55", transform: "scale(0.85)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
      },

    },
  },
  plugins: [],
};

export default config;
