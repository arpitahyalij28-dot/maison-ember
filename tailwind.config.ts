import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{ts,tsx}",
    "./config/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        surface: "var(--surface)",
        "surface-elevated": "var(--surface-elevated)",
        "text-primary": "var(--text-primary)",
        "text-muted": "var(--text-muted)",
        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
        saffron: "var(--saffron)",
        terracotta: "var(--terracotta)",
        border: "var(--border)",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "var(--font-tiro-hindi)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "var(--font-noto-hindi)", "system-ui", "sans-serif"],
        "hindi-serif": ["var(--font-tiro-hindi)", "var(--font-cormorant)", "serif"],
        "hindi-sans": ["var(--font-noto-hindi)", "var(--font-dm-sans)", "sans-serif"],
      },
      maxWidth: {
        editorial: "1200px",
      },
      spacing: {
        section: "7.5rem",
        "section-mobile": "4rem",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
