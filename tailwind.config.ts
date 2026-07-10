import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0C",
        ember: "#1A1613",
        brass: "#C9A46B",
        bone: "#F5EFE6",
        smoke: "#2A2320",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        sans: ['"Inter Tight"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      letterSpacing: {
        wider: "0.08em",
        widest: "0.24em",
      },
    },
  },
  plugins: [],
} satisfies Config;
