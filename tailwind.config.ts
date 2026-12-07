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
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Client portal tokens. Values live in app/portal/portal.css, so the
        // portal can be restyled without touching components.
        portal: {
          bg: "var(--portal-bg)",
          surface: "var(--portal-surface)",
          sunken: "var(--portal-sunken)",
          ink: "var(--portal-ink)",
          body: "var(--portal-body)",
          muted: "var(--portal-muted)",
          line: "var(--portal-line)",
          accent: "var(--portal-accent)",
          "accent-ink": "var(--portal-accent-ink)",
          good: "var(--portal-good)",
          warn: "var(--portal-warn)",
          bad: "var(--portal-bad)",
        },
      },
    },
  },
  plugins: [],
};
export default config;
