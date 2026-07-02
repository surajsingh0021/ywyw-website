import { useState } from "react";

/*
  useTheme — light ↔ "warm dusk" dark.
  LIGHT is the brand default for first-time visitors, regardless of OS preference.
  The bootstrap script in index.html applies a previously SAVED choice before first
  paint (no flash); this hook flips the theme, persists the explicit choice, and keeps
  the browser theme-color in sync. The swap animates on the brand ease via a
  short-lived `theme-anim` class (see index.css).
*/
const STORAGE_KEY = "ywyw-theme";
const THEME_COLOR = { light: "#FBF6EC", dark: "#241B12" };

function applyTheme(dark) {
  const root = document.documentElement;
  root.classList.add("theme-anim");
  window.clearTimeout(applyTheme._t);
  applyTheme._t = window.setTimeout(() => root.classList.remove("theme-anim"), 400);
  root.classList.toggle("dark", dark);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? THEME_COLOR.dark : THEME_COLOR.light);
}

export default function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  const toggle = () => {
    const next = !dark;
    try {
      localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {
      /* private mode — the session still switches */
    }
    applyTheme(next);
    setDark(next);
  };

  return { dark, toggle };
}
