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
        paper: "rgb(var(--c-paper) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        graphite: "rgb(var(--c-graphite) / <alpha-value>)",
        "graphite-ink": "rgb(var(--c-graphite-ink) / <alpha-value>)",
        lime: "rgb(var(--c-lime) / <alpha-value>)",
        "lime-ink": "rgb(var(--c-lime-ink) / <alpha-value>)",
        rec: "rgb(var(--c-rec) / <alpha-value>)",
        "rec-paper": "#C9301F",
        leak: "#FFB23F",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        name: ["clamp(5.125rem, 23vw, 22rem)", { lineHeight: "0.95", letterSpacing: "0em" }],
        mega: ["clamp(3.875rem, 18vw, 19rem)", { lineHeight: "0.95", letterSpacing: "0em" }],
        d1: ["clamp(2.625rem, 8.5vw, 7.75rem)", { lineHeight: "0.95", letterSpacing: "0em" }],
        d2: ["clamp(1.75rem, 4.3vw, 3.875rem)", { lineHeight: "0.96", letterSpacing: "0.005em" }],
        lead: ["clamp(1.125rem, 1.6vw, 1.5rem)", { lineHeight: "1.33", letterSpacing: "-0.01em" }],
        body: ["1rem", { lineHeight: "1.5", letterSpacing: "0em" }],
        meta: ["0.75rem", { lineHeight: "1.33", letterSpacing: "0.06em" }],
      },
    },
  },
  plugins: [],
};

export default config;
