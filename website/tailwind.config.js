/**
 * YWYW — Tailwind config
 * Every value here is a brand token from BRAND_GUIDELINES.html / 00_MASTER_CONTEXT.md (canonical).
 * The 4px spacing scale, named colour tokens, and type scale live here so no page can use an off-system value.
 */
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    // Lock the spacing scale to the brand's 4px set — no 17px, no 30px possible.
    spacing: {
      0: "0px",
      1: "4px",
      2: "8px",
      3: "12px",
      4: "16px",
      6: "24px",
      8: "32px",
      12: "48px",
      16: "64px",
      24: "96px",
      32: "128px",
      // a couple of helpers that resolve to scale values
      px: "1px",
      11: "44px", // minimum touch target
    },
    extend: {
      colors: {
        // Action / brand
        primary: {
          DEFAULT: "#2F6E8F", // links, primary CTA
          hover: "#C07B3F", // signature blue → clay on hover
          active: "#255A75", // pressed
          ink: "#FFFFFF", // text on primary
        },
        accent: "#C07B3F", // clay — seasoning only
        secondary: "#6E9C7E", // soft green — growth/legacy, secondary actions
        // Surfaces
        bg: "#FBF6EC", // warm cream page background
        surface: "#FFFFFF", // cards, sheets
        "surface-alt": "#F6EFE0", // section banding
        // Text + structure
        ink: "#3A2E22", // primary text (never pure black)
        muted: "#8A7A66", // secondary text, captions
        line: "#E9DFCB", // hairlines, dividers
        // Status
        success: "#4E8A5B",
        warning: "#C98A2B",
        error: "#B4543E",
        info: "#3E7CA8",
        disabled: "#CFC6B5",
        overlay: "#281A0C",
        // Neutral ramp
        cream: { 50: "#FBF6EC", 100: "#F6EFE0" },
        sand: { 200: "#E9DFCB", 300: "#D8CBB0" },
        taupe: { 400: "#B6A788", 500: "#8A7A66" },
        bark: { 600: "#6A5A47", 700: "#4C4031", 800: "#3A2E22", 900: "#241B12" },
      },
      fontFamily: {
        // Fraunces = display/headlines · Nunito Sans = body/UI
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Nunito Sans"', "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      fontSize: {
        // Brand type scale (px) → rem
        caption: ["0.78rem", { lineHeight: "1.4" }], // 12.5
        small: ["0.875rem", { lineHeight: "1.5" }], // 14
        button: ["0.9375rem", { lineHeight: "1" }], // 15
        body: ["1rem", { lineHeight: "1.6" }], // 16
        h4: ["1.1875rem", { lineHeight: "1.3" }], // 19
        lead: ["1.25rem", { lineHeight: "1.6" }], // 20
        h3: ["1.5rem", { lineHeight: "1.2" }], // 24
        h2: ["2.125rem", { lineHeight: "1.15" }], // 34
        h1: ["2.875rem", { lineHeight: "1.08" }], // 46
        display: ["4rem", { lineHeight: "1.05" }], // 64
      },
      borderRadius: {
        md: "11px",
        lg: "16px",
        xl: "20px",
        pill: "999px",
      },
      boxShadow: {
        // Warm shadows only — never cold grey. Layered for soft afternoon-light depth.
        soft: "0 6px 18px rgba(58,46,34,.08)",
        warm: "0 1px 2px rgba(58,46,34,.05), 0 10px 28px rgba(58,46,34,.09)",
        "warm-lg": "0 2px 6px rgba(58,46,34,.06), 0 22px 50px rgba(58,46,34,.14)",
        "warm-xl": "0 4px 10px rgba(58,46,34,.07), 0 36px 72px rgba(58,46,34,.18)",
        md: "0 12px 34px rgba(58,46,34,.12)",
        lift: "0 16px 40px rgba(58,46,34,.16)",
        focus: "0 0 0 3px rgba(47,110,143,.45)",
        "inset-line": "inset 0 0 0 1px rgba(233,223,203,.9)",
      },
      maxWidth: {
        content: "1200px",
        prose: "720px",
        readable: "820px",
      },
      transitionTimingFunction: {
        brand: "cubic-bezier(.22,.61,.36,1)",
      },
      transitionDuration: {
        brand: "340ms",
      },
    },
  },
  plugins: [],
};
