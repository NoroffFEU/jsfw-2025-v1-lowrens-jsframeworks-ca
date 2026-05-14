import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        warmBg: "var(--bg-warm)",
        surface: "var(--surface)",
        fg: "var(--fg)",
        muted: "var(--muted)",
        borderSoft: "var(--border-soft)",
        accent: "var(--accent)",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
      },
      borderRadius: {
        xl2: "1.4rem",
      },
      fontFamily: {
        display: ["var(--font-dm-serif)", "serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
