---
name: ywyw-framer-motion
description: "YWYW motion & animation implementation with Framer Motion (React). Use when adding any animation, transition, hover effect, scroll reveal, stagger, or page transition to a YWYW component. Enforces YWYW's CALM motion system — gentle reveals, brand easing, reduced-motion support — and forbids bouncy/flashy/spectacle motion. Keywords: animation, motion, framer-motion, transition, hover, scroll reveal, fade, stagger, micro-interaction, whileInView, variants."
---

# YWYW — Framer Motion (calm motion, in code)

How to implement motion for YWYW with Framer Motion. The brand's motion *philosophy* lives in `01_CREATIVE_CONSTITUTION.md` §8; this skill is the **code-level how**. YWYW motion = **clarity arriving, not decoration.** Reveal, don't perform.

## 🔒 The locked motion rules (never break)

- **Easing:** `cubic-bezier(.22,.61,.36,1)` → in Framer: `[0.22, 0.61, 0.36, 1]`.
- **Duration:** ~`0.34s` for normal elements (a touch longer, ~0.5s, for large/hero elements).
- **Reveal, don't perform:** subtle **fade + slight rise** on scroll-in. No parallax circus, no flashy page transitions.
- **No bounce.** Avoid springy/bouncy motion. If you use `spring`, keep it heavily damped (no overshoot) — prefer `tween` with the brand ease.
- **Hover = gentle warmth/lift**, never a jolt and **never a layout-shifting scale**. Animate colour/shadow/translateY by a few px, not `scale` that pushes siblings.
- **Always honour reduced motion** via `useReducedMotion()` — collapse to instant or opacity-only.
- **One coordinated motion idea per section.** Don't animate everything.

## Setup

```bash
npm i framer-motion
```

```jsx
import { motion, useReducedMotion } from "framer-motion";
```

## Brand tokens (define once, reuse everywhere)

```js
// motion/tokens.js
export const EASE = [0.22, 0.61, 0.36, 1];
export const DUR = 0.34;
export const brandTransition = { duration: DUR, ease: EASE };
```

## Pattern 1 — Scroll reveal (the default)

Fade + slight rise, fires once when it enters view.

```jsx
const reveal = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1, y: 0, transition: { duration: DUR, ease: EASE } },
};

export function Reveal({ children }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={reduce ? undefined : reveal}
      initial={reduce ? false : "hidden"}
      whileInView={reduce ? undefined : "show"}
      viewport={{ once: true, amount: 0.3 }}   // once = no re-trigger on scroll back
    >
      {children}
    </motion.div>
  );
}
```

## Pattern 2 — Gentle stagger (children appear in sequence)

```jsx
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 14 },
  show:   { opacity: 1, y: 0, transition: { duration: DUR, ease: EASE } },
};
// <motion.ul variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
//   {rows.map(r => <motion.li key={r.id} variants={item}>…</motion.li>)}
```

Keep stagger subtle (≤0.08s). Long staggers feel like a performance — avoid.

## Pattern 3 — Hover / tap (no layout shift)

```jsx
<motion.button
  whileHover={{ y: -2, boxShadow: "0 12px 34px rgba(58,46,34,.12)" }}
  whileTap={{ y: 0 }}
  transition={brandTransition}
  className="bg-primary hover:bg-accent ..."   // signature blue→clay via classes
>
  Reserve a free seat
</motion.button>
```

- Lift by a few px + soft warm shadow. **Do NOT** use `scale: 1.05+` (shifts layout, an AI tell).
- The blue→clay colour change is the signature — drive it with the brand tokens (Tailwind classes or `animate` colour), gently.

## Pattern 4 — Reduced motion (mandatory)

```jsx
const reduce = useReducedMotion();
// If reduce: skip transforms, show content immediately (opacity-only at most).
const variants = reduce
  ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
  : reveal;
```

Every animated component must have this branch. No exceptions.

## Pattern 5 — Section / route transition (subtle)

```jsx
<motion.main
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: DUR, ease: EASE }}
>
```

A quiet fade. No slide-from-side, no zoom, no flip.

## 🚫 Forbidden (Framer-specific)

- `type: "spring"` with bounce / overshoot.
- `whileHover={{ scale: 1.1 }}` or any scale that reflows siblings.
- Parallax on multiple layers / scroll-jacking.
- Infinite attention-grab loops on CTAs (pulsing, wobbling) — reads as urgency, which YWYW bans.
- Different easings/durations per component — always use the brand tokens.
- Animating `width`/`height`/`top`/`left` — animate `transform`/`opacity` for performance.

## ✅ Pre-ship checklist

- [ ] Uses `EASE` `[0.22,0.61,0.36,1]` and `DUR` `0.34` (not Framer defaults).
- [ ] Scroll reveals use `viewport={{ once: true }}`.
- [ ] Hover lifts by a few px — no layout-shifting scale.
- [ ] `useReducedMotion()` branch present and tested.
- [ ] No bounce, no parallax circus, no pulsing CTAs.
- [ ] One motion idea per section; nothing over-animated.

---

*Educational service, not a law firm. · YWYW — Your Will, Your Way · ywyw-framer-motion skill*
