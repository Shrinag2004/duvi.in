import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Alpha steps the codebase uses that are not on Tailwind's default
      // scale. Without these, bg-primary/8 and friends generate no rule at
      // all and the element renders fully transparent.
      opacity: {
        2: "0.02", 3: "0.03", 6: "0.06", 8: "0.08", 12: "0.12",
        18: "0.18", 22: "0.22", 45: "0.45", 55: "0.55", 65: "0.65",
        85: "0.85", 87: "0.87",
      },
      colors: {
        // ── SDV Group Semantic Tokens (RGB channels + <alpha-value>) ──
        primary: {
          DEFAULT: "rgb(var(--sdv-primary) / <alpha-value>)",
          foreground: "rgb(var(--sdv-primary-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--sdv-accent) / <alpha-value>)",
          foreground: "rgb(var(--sdv-accent-foreground) / <alpha-value>)",
        },
        background: "rgb(var(--sdv-background) / <alpha-value>)",
        surface: "rgb(var(--sdv-surface) / <alpha-value>)",
        // The logo's gradient, for the hero band and anything else that
        // should carry the mark's colour rather than the flat brand dark.
        "brand-from": "rgb(var(--sdv-brand-from) / <alpha-value>)",
        "brand-to": "rgb(var(--sdv-brand-to) / <alpha-value>)",
        "text-primary": "rgb(var(--sdv-text-primary) / <alpha-value>)",
        "text-muted": "rgb(var(--sdv-text-muted) / <alpha-value>)",
        border: "rgb(var(--sdv-border) / <alpha-value>)",

        // ── General tokens used by shadcn components ──────────────────────────
        foreground: "hsl(var(--foreground))",

        // ── shadcn/ui Tokens (HSL CSS variables for component compatibility) ──
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};
export default config;
