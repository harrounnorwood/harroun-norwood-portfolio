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
        /* Light palette */
        canvas: "#F4F6FB",
        canvasLine: "#E1E7F5",
        ink: "#161A2B",
        muted: "#5C6580",
        surface: "#FFFFFF",
        trigger: "#FF6B4A",
        triggerSoft: "#FFE6DD",
        action: "#4C5FD5",
        actionSoft: "#E7EAFB",
        /* Dark palette */
        "dark-canvas": "#0D0F1A",
        "dark-surface": "#131725",
        "dark-line": "#252A40",
        "dark-ink": "#E8ECF7",
        "dark-muted": "#8B93B5",
        "dark-actionSoft": "#1C2050",
        "dark-triggerSoft": "#2A1208",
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
