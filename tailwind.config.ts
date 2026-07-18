import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg:          "#0D0810",
        surface:     "#150D1A",
        "surface-2": "#1E1228",
        border:      "#2D1B3D",
        pink:        "#FF2D78",
        "pink-light":"#FF85B3",
        "pink-soft": "#FFB3D1",
        yellow:      "#FFE600",
        cyan:        "#00F5FF",
        muted:       "#C9A0BC",
      },
      fontFamily: {
        grotesk: ["Space Grotesk", "sans-serif"],
        inter:   ["Inter", "sans-serif"],
        mono:    ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
