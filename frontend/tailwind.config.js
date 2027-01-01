/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"EB Garamond"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "Consolas", "ui-monospace", "monospace"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        background: "rgb(var(--bg) / <alpha-value>)",
        sidebar: "rgb(var(--bg-sidebar) / <alpha-value>)",
        paper: "rgb(var(--bg-paper) / <alpha-value>)",
        "paper-muted": "rgb(var(--bg-paper-muted) / <alpha-value>)",
        secondary: "rgb(var(--bg-secondary) / <alpha-value>)",
        tertiary: "rgb(var(--bg-tertiary) / <alpha-value>)",
        card: "rgb(var(--bg-paper) / <alpha-value>)",
        "on-hard": "rgb(var(--on-hard) / <alpha-value>)",
        hard: "rgb(var(--hard) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        "ink-strong": "rgb(var(--ink-strong) / <alpha-value>)",
        "text-secondary": "rgb(var(--text-secondary) / <alpha-value>)",
        "muted-foreground": "rgb(var(--muted-foreground) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        "border-subtle": "rgb(var(--border-subtle) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-subtle": "rgb(var(--accent-subtle) / <alpha-value>)",
        overlay: "rgb(var(--overlay) / <alpha-value>)",
      },
      boxShadow: {
        archive: "5px 5px 0 rgb(var(--hard-shadow))",
        "archive-sm": "4px 4px 0 rgb(var(--soft-shadow))",
        polaroid: "0 16px 28px rgb(var(--soft-shadow))",
      },
    },
  },
  plugins: [],
};
