import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // ENKINDLE strict palette
        cosmos: "#491111", // Chocolate Cosmos — primary (55%)
        morocco: "#A31E22", // Morocco — secondary (12%)
        ignite: "#E53834", // Basic Red — ignition (3%)
        dark: "#0B1C1C", // Gunmetal-dark (20%)
        ink: "#000000",
        bone: "#F4F2F2", // White (10%)
        mist: "#C9D3D3", // Light Gray
        glow: "#646464", // opacity-only glow
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "ui-serif", "Georgia", "serif"],
        sans: ['"Inter Tight"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      letterSpacing: {
        wider: "0.08em",
        widest: "0.24em",
        sanctuary: "0.32em",
      },
      keyframes: {
        "ignite-pulse": {
          "0%,100%": { opacity: "0.75", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        flicker: {
          "0%,100%": { opacity: "0.9", transform: "scaleY(1)" },
          "40%": { opacity: "1", transform: "scaleY(1.05)" },
          "70%": { opacity: "0.82", transform: "scaleY(0.97)" },
        },
        drift: {
          "0%": { transform: "translateY(0) translateX(0)", opacity: "0" },
          "20%": { opacity: "0.4" },
          "100%": { transform: "translateY(-120px) translateX(20px)", opacity: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "ignite-pulse": "ignite-pulse 2.6s ease-in-out infinite",
        flicker: "flicker 2.4s ease-in-out infinite",
        drift: "drift 6s ease-out infinite",
        "fade-up": "fade-up 0.9s cubic-bezier(0.16,1,0.3,1) both",
      },
    },
  },
  plugins: [],
} satisfies Config;
