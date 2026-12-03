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
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        fg: "var(--fg)",
        muted: "var(--muted)",
        rule: "var(--rule)",
        hair: "var(--hair)",
        accent: "var(--accent)",
        "on-accent": "#111111",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
        body: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        hero: ["clamp(2.5rem, 5.4vw, 5.5rem)", { lineHeight: "0.9", letterSpacing: "-0.035em" }],
        h2: ["clamp(2rem, 4.6vw, 4.25rem)", { lineHeight: "0.92", letterSpacing: "-0.03em" }],
        h3: ["1.375rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        lead: ["clamp(1.125rem, 1.5vw, 1.375rem)", { lineHeight: "1.45", letterSpacing: "-0.01em" }],
        d1: ["clamp(2rem, 4.6vw, 4.25rem)", { lineHeight: "0.92", letterSpacing: "-0.03em" }],
        d2: ["clamp(1.75rem, 3.6vw, 3rem)", { lineHeight: "0.96", letterSpacing: "-0.02em" }],
        body: ["1rem", { lineHeight: "1.55", letterSpacing: "0em" }],
        meta: ["0.75rem", { lineHeight: "1.33", letterSpacing: "0.02em" }],
      },
    },
  },
  plugins: [],
};

export default config;
