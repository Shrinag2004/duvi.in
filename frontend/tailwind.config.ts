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
      colors: {
        // ── SDV Ventures Semantic Tokens (direct CSS variable, hex-based) ──
        primary: {
          DEFAULT: "var(--sdv-primary)",
          foreground: "var(--sdv-primary-foreground)",
        },
        accent: {
          DEFAULT: "var(--sdv-accent)",
          foreground: "var(--sdv-accent-foreground)",
        },
        background: "var(--sdv-background)",
        surface: "var(--sdv-surface)",
        // The logo's gradient, for the hero band and anything else that
        // should carry the mark's colour rather than the flat brand dark.
        "brand-from": "var(--sdv-brand-from)",
        "brand-to": "var(--sdv-brand-to)",
        "text-primary": "var(--sdv-text-primary)",
        "text-muted": "var(--sdv-text-muted)",
        border: "var(--sdv-border)",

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
