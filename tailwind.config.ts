import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  // Button variants and sizes are built as `button-${variant}` in Button.tsx, so the scanner cannot see them.
  safelist: [{ pattern: /^button-(primary|accent|secondary|ghost|sm|md|lg)$/ }],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        // Theme tokens (light only)
        bg: "var(--bg)",
        surface: "var(--surface)",
        panel: "var(--panel)",
        "surface-2": "var(--surface-2)",
        fg: "var(--fg)",
        muted: "var(--muted)",
        rule: "var(--rule)",
        hair: "var(--hair)",
        accent: "var(--accent)",
        "on-accent": "var(--on-accent)",
        mark: "var(--mark)",
        ring: "var(--ring)",
        status: "var(--status)",
        // Fixed-colour tiles (same in both themes)
        ink: "rgb(var(--ink) / <alpha-value>)",
        "ink-2": "rgb(var(--ink-2) / <alpha-value>)",
        paper: "#FFFFFF",
        sage: "#83D7EA",
        snow: "#F5F5F7",
        lime: "#83D7EA",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        index: ["var(--font-index)", "Impact", "sans-serif"],
        body: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        odia: ["var(--font-odia)", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: ["clamp(2rem, 4.1vw, 3.75rem)", { lineHeight: "1.04", letterSpacing: "-0.03em" }],
        h2: ["clamp(2rem, 4.2vw, 3.5rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        h3: ["1.375rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        lead: ["clamp(1.0625rem, 1.4vw, 1.25rem)", { lineHeight: "1.5", letterSpacing: "-0.01em" }],
        d1: ["clamp(2rem, 4.2vw, 3.5rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        d2: ["clamp(1.75rem, 3.4vw, 2.75rem)", { lineHeight: "1.04", letterSpacing: "-0.02em" }],
        index: ["clamp(4rem, 9vw, 7.5rem)", { lineHeight: "0.9", letterSpacing: "0" }],
        body: ["1rem", { lineHeight: "1.6", letterSpacing: "0em" }],
        meta: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.08em" }],
      },
    },
  },
  plugins: [
    // `fine:hover:` = hover styles only where a mouse exists
    plugin(({ addVariant }) => {
      addVariant("fine", "@media (hover: hover) and (pointer: fine)");
    }),
  ],
};

export default config;
