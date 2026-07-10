import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Green phosphor terminal palette
        term: {
          bg: "#0a0e0a",
          bgAlt: "#0d140d",
          panel: "#0f1a0f",
          green: "#00ff9c",
          greenBright: "#4dffb8",
          greenDim: "#00b36f",
          greenFaint: "#0a5c3a",
          amber: "#ffb000",
          red: "#ff5555",
          cyan: "#33ffee",
          text: "#8affc1",
          muted: "#3f8f63",
        },
      },
      fontFamily: {
        mono: ["var(--font-vt323)", "monospace"],
        pixel: ["var(--font-press-start)", "monospace"],
      },
      boxShadow: {
        glow: "0 0 4px rgba(0,255,156,0.7), 0 0 12px rgba(0,255,156,0.4)",
        glowStrong:
          "0 0 6px rgba(0,255,156,0.9), 0 0 20px rgba(0,255,156,0.5), 0 0 40px rgba(0,255,156,0.2)",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "3%": { opacity: "0.85" },
          "6%": { opacity: "1" },
          "48%": { opacity: "1" },
          "49%": { opacity: "0.7" },
          "50%": { opacity: "1" },
          "78%": { opacity: "1" },
          "79%": { opacity: "0.9" },
          "80%": { opacity: "1" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        textShadowPulse: {
          "0%, 100%": { textShadow: "0 0 4px rgba(0,255,156,0.7)" },
          "50%": { textShadow: "0 0 8px rgba(0,255,156,0.9)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        flicker: "flicker 4s infinite",
        scanline: "scanline 8s linear infinite",
        blink: "blink 1s step-end infinite",
        pulseGlow: "textShadowPulse 3s ease-in-out infinite",
        fadeUp: "fadeUp 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
