/**
 * YWYW — Tailwind config
 * Every value here is a brand token from BRAND_GUIDELINES.html / 00_MASTER_CONTEXT.md (canonical).
 * Colours are CSS variables (RGB triplets) defined in index.css so the whole system swaps
 * between the light (warm cream) and dark ("warm dusk") themes — no hard-coded hexes in components.
 * The 4px spacing scale, named colour tokens, and type scale live here so no page can use an off-system value.
 */

// Every colour reads a CSS variable so both themes share one token name.
const c = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    // Lock the spacing scale to the brand's 4px grid — no 17px, no 30px possible.
    // Rhythm gaps use the documented set (4/8/12/16/24/32/48/64/96/128);
    // the extra keys are component-size helpers that still land on the grid.
    spacing: {
      0: "0px",
      1: "4px",
      2: "8px",
      3: "12px",
      4: "16px",
      5: "20px",
      6: "24px",
      8: "32px",
      9: "36px",
      10: "40px",
      12: "48px",
      14: "56px",
      16: "64px",
      20: "80px",
      24: "96px",
      32: "128px",
      // helpers
      px: "1px",
      1.5: "6px", // micro icon–text gap
      2.5: "10px", // compact list gap
      11: "44px", // minimum touch target
    },
    extend: {
      colors: {
        // Action / brand
        primary: {
          DEFAULT: c("primary"), // links, primary CTA
          hover: c("primary-hover"), // signature blue → clay on hover
          active: c("primary-active"), // pressed
          ink: c("primary-ink"), // text on primary
        },
        accent: c("accent"), // clay — seasoning only
        "accent-deep": c("accent-deep"), // darker clay for SMALL text (eyebrows, chips) — AA on cream
        secondary: c("secondary"), // soft green — growth/legacy, secondary actions
        // Surfaces
        bg: c("bg"), // warm cream page background / deep warm brown in dark
        surface: c("surface"), // cards, sheets
        "surface-alt": c("surface-alt"), // section banding
        // Text + structure
        ink: c("ink"), // primary text (never pure black)
        muted: c("muted"), // secondary text, captions
        line: c("line"), // hairlines, dividers
        // Status
        success: c("success"),
        warning: c("warning"),
        error: c("error"),
        info: c("info"),
        disabled: c("disabled"),
        overlay: c("overlay"),
        // Neutral ramp (theme-aware: text steps lighten in dark, bands deepen)
        cream: { 50: c("cream-50"), 100: c("cream-100") },
        sand: { 200: c("sand-200"), 300: c("sand-300") },
        taupe: { 400: c("taupe-400"), 500: c("taupe-500") },
        bark: { 600: c("bark-600"), 700: c("bark-700"), 800: c("bark-800"), 900: c("bark-900") },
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
        // Values are variables: warm rgba(58,46,34) in light, deeper warm black in dark.
        soft: "var(--shadow-soft)",
        warm: "var(--shadow-warm)",
        "warm-lg": "var(--shadow-warm-lg)",
        "warm-xl": "var(--shadow-warm-xl)",
        md: "var(--shadow-md)",
        lift: "var(--shadow-lift)",
        focus: "0 0 0 3px rgb(var(--c-primary) / .45)",
        "inset-line": "inset 0 0 0 1px rgb(var(--c-line) / .9)",
      },
      maxWidth: {
        // Expansive, edge-aware canvas — capped only for ultra-wide monitors.
        content: "1520px",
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
