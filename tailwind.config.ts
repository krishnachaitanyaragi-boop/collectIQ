import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#080B14",
        foreground: "#F8FAFC",
        sidebar: {
          DEFAULT: "#0B0F19",
          border: "#1E2638",
          hover: "#151C2D",
          active: "#1A2236",
        },
        card: {
          DEFAULT: "#111625",
          elevated: "#151C2D",
          hover: "#161E32",
          border: "#252D40",
          subtle: "#1E2638",
        },
        border: {
          DEFAULT: "#252D40",
          light: "#2E3850",
          subtle: "#1B2232",
        },
        brand: {
          violet: "#8B5CF6",
          "violet-light": "#A78BFA",
          "violet-dark": "#7C3AED",
          cyan: "#22D3EE",
          "cyan-light": "#67E8F9",
          "cyan-dark": "#06B6D4",
        },
        text: {
          primary: "#F8FAFC",
          secondary: "#9299AD",
          muted: "#64748B",
          dim: "#475569",
        },
        status: {
          success: "#34D399",
          "success-bg": "rgba(52, 211, 153, 0.12)",
          warning: "#FBBF24",
          "warning-bg": "rgba(251, 191, 36, 0.12)",
          danger: "#FB7185",
          "danger-bg": "rgba(251, 113, 133, 0.12)",
          info: "#22D3EE",
          "info-bg": "rgba(34, 211, 238, 0.12)",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      fontSize: {
        "2xs": ["0.8125rem", { lineHeight: "1.2rem" }],  // ~13px
        xs: ["0.9375rem", { lineHeight: "1.35rem" }],    // ~15px (crisp badges, tags, captions)
        sm: ["1.0625rem", { lineHeight: "1.6rem" }],     // ~17px (clear body, table rows, inputs)
        base: ["1.1875rem", { lineHeight: "1.75rem" }],  // ~19px (prominent subheadings, cards)
        lg: ["1.3125rem", { lineHeight: "1.85rem" }],    // ~21px (section titles)
        xl: ["1.5625rem", { lineHeight: "2.1rem" }],     // ~25px (modal headers)
        "2xl": ["1.9375rem", { lineHeight: "2.35rem" }], // ~31px (major titles)
        "3xl": ["2.375rem", { lineHeight: "2.65rem" }],  // ~38px (KPI financial figures)
        "4xl": ["3rem", { lineHeight: "1.1" }],          // ~48px (hero analytics metrics)
        "5xl": ["3.75rem", { lineHeight: "1.1" }],       // ~60px
      },
      boxShadow: {
        aurora: "0 0 35px -5px rgba(139, 92, 246, 0.15), 0 0 15px -3px rgba(34, 211, 238, 0.1)",
        "aurora-strong": "0 0 50px -5px rgba(139, 92, 246, 0.25), 0 0 25px -3px rgba(34, 211, 238, 0.2)",
        "card-sm": "0 1px 2px 0 rgba(0, 0, 0, 0.4)",
        "card-md": "0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -2px rgba(0, 0, 0, 0.5)",
        "card-lg": "0 10px 15px -3px rgba(0, 0, 0, 0.6), 0 4px 6px -4px rgba(0, 0, 0, 0.6)",
        "glow-violet": "0 0 20px -2px rgba(139, 92, 246, 0.35)",
        "glow-cyan": "0 0 20px -2px rgba(34, 211, 238, 0.35)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-dark-aurora": "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(139, 92, 246, 0.15), rgba(34, 211, 238, 0.05), transparent 70%)",
        "card-gradient": "linear-gradient(180deg, rgba(21, 28, 45, 0.6) 0%, rgba(17, 22, 37, 0.8) 100%)",
        "violet-cyan": "linear-gradient(135deg, #8B5CF6 0%, #22D3EE 100%)",
        "violet-cyan-subtle": "linear-gradient(135deg, rgba(139, 92, 246, 0.12) 0%, rgba(34, 211, 238, 0.08) 100%)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow-pulse": "glow 3s ease-in-out infinite alternate",
        "flow-line": "flow 2s linear infinite",
      },
      keyframes: {
        glow: {
          "0%": { opacity: "0.4" },
          "100%": { opacity: "0.9" },
        },
        flow: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
