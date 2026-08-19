import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        crema: "#F7EFE1",
        sillar: "#EFE4CF",
        petroleo: "#063B3A",
        "petroleo-900": "#03211F",
        aji: "#EFA00B",
        "aji-600": "#C97E05",
        lima: "#A7C957",
        rocoto: "#E0492A",
        tinta: "#14120E"
      },
      fontFamily: {
        display: ["var(--font-young)", "Georgia", "serif"],
        sans: ["var(--font-onest)", "system-ui", "sans-serif"],
        mono: ["var(--font-spline)", "ui-monospace", "monospace"]
      },
      borderRadius: {
        bento: "1.75rem"
      },
      keyframes: {
        "sheen-x": {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" }
        },
        "marquee-x": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        "pin-pulse": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.9" },
          "50%": { transform: "scale(1.9)", opacity: "0" }
        },
        "steam-rise": {
          "0%": { transform: "translateY(0) scaleX(1)", opacity: "0" },
          "35%": { opacity: "0.55" },
          "100%": { transform: "translateY(-42px) scaleX(1.7)", opacity: "0" }
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        "sheen-x": "sheen-x 2.6s ease-in-out infinite",
        "marquee-x": "marquee-x 26s linear infinite",
        "pin-pulse": "pin-pulse 2.4s ease-out infinite",
        "steam-rise": "steam-rise 3.4s ease-out infinite",
        "float-slow": "float-slow 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
