---
name: ywyw-design-qa
description: "YWYW design quality gate. Use AFTER building or editing ANY YWYW page, screen, or UI component, and BEFORE showing it to the user — to verify brand fidelity, accessibility, interaction states, copy compliance, and that nothing looks AI-generated/templated. Keywords: review UI, design QA, check page, before delivery, quality check, accessibility audit, brand check, polish, impeccable, pre-ship."
---

# YWYW — Design QA gate

Run this checklist on every page/component **before delivering it**. The standard: **handcrafted, calm, warm, editorial — and unmistakably YWYW, never a generic AI template.** Full rules live in `01_CREATIVE_CONSTITUTION.md` and `02_AGENCY_PROMPT.md`; this skill is the **pass/fail gate**.

**How to use:** after building/editing UI, walk every section below. **If any item fails, fix it before showing the user.** Then state briefly what you checked. The 🚫 "AI tells" are hard fails — if present, **redo the layout**.

---

## 1. Brand fidelity 🔒
- [ ] Every colour is a **named token** (`#2F6E8F`, `#C07B3F`, cream `#FBF6EC`, ink `#3A2E22`…) — no off-palette hexes.
- [ ] Colour balance ≈ **60% cream/white · 30% ink/neutrals · 10% blue + clay**. Clay used sparingly.
- [ ] Primary buttons use the **signature blue → clay hover** (deeper blue on active).
- [ ] Headlines = **Fraunces**, body/UI = **Nunito Sans**. No long body set in Fraunces.
- [ ] Logo in **full colour**, clear space respected, never recoloured/knocked-out.

## 2. 🚫 AI-slop tells (HARD FAIL → redo)
- [ ] **NOT** a centered hero + subhead + 3 identical feature cards.
- [ ] **No** gradient/mesh/aurora **blob** backgrounds.
- [ ] **No** glassmorphism / frosted-everything.
- [ ] **No** dark mode, neon, or "AI purple."
- [ ] **No** random grid of identical rounded cards just to fill width.
- [ ] **No** generic SaaS template look. *If this could be any startup, redo it.*

## 3. Layout & spacing
- [ ] Every spacing value is on the **4px scale** (4/8/12/16/24/32/48/64/96/128) — no 17px, no 30px.
- [ ] Generous **cream whitespace**; sections breathe (96–128px desktop / 56–72px mobile vertical padding).
- [ ] **Intentional composition** (some asymmetry, strong edges) — not everything centered.
- [ ] Body **line length 60–72 characters**.
- [ ] Consistent max content width (~1200px; text blocks narrower).

## 4. Typography
- [ ] Clear hierarchy via **size + weight + space**, not boxes/colour tricks.
- [ ] Headline line-height tight-ish (1.05–1.2), body generous (1.5–1.65).
- [ ] Numerals as numerals; sentence case (all-caps only for tiny labels with tracking).

## 5. Accessibility (non-negotiable)
- [ ] Contrast **AA**: body ≥ 4.5:1, large text/UI ≥ 3:1.
- [ ] Body text **≥ 16px**; touch targets **≥ 44×44px**.
- [ ] **Focus ring visible** on every interactive element (never removed).
- [ ] **Never colour alone** to carry meaning (pair with icon/text).
- [ ] Form labels **above** fields (never placeholder-only); inputs ≥16px.
- [ ] Real alt text; logical heading order; `prefers-reduced-motion` honoured.

## 6. Interaction & states
- [ ] Every interactive element has **default / hover / focus / active / disabled** designed.
- [ ] Lists/forms have **loading (soft skeleton) / empty / error / success** states.
- [ ] **Hover never shifts layout** (no `scale: 1.1`) — lift a few px + soft warm shadow.
- [ ] All clickable elements show `cursor-pointer` + clear hover feedback.

## 7. Motion
- [ ] Uses brand easing `cubic-bezier(.22,.61,.36,1)` ~`.34s` (defer to **ywyw-framer-motion** skill).
- [ ] **No** bounce/springs, **no** parallax circus, **no** pulsing/looping CTAs, **no** flashy transitions.
- [ ] Animates `transform`/`opacity` (not width/height/top/left).

## 8. Copy & compliance 📌
- [ ] **Plain English, 8th-grade, active voice**, warm — the "calm friend," never lawyer/salesperson.
- [ ] **No advice** (no "you should set up a trust"), **no tax/investment claims**, **no jargon**.
- [ ] **No urgency / scarcity / countdowns**, **no fear-of-death** framing.
- [ ] Every primary CTA routes to a **free webinar** or a **1-on-1 session**.
- [ ] **No invented stats/testimonials** — clearly-labelled placeholders only (`[stat placeholder]`).

## 9. Imagery
- [ ] Real families / warm golden-hour / candid home moments — diverse, multigenerational.
- [ ] **No** lawyers, gavels, courtrooms, suits, money piles, contract handshakes, cold/dark stock.
- [ ] 16px corners; warm bottom scrim when text sits over an image; warm (not grey) shadows.

## 10. Mobile
- [ ] **Phone-first**; headlines + CTAs land cleanly on a small screen.
- [ ] **No horizontal scroll**; checked at 375 / 768 / 1024 / 1440px.

---

### Final gate
*"Would the calm friend who already did the homework ship this — for a nervous family, on a phone, about something that matters?"* If yes, deliver. If it feels like a template or a flex, **redo it.**

---

*Educational service, not a law firm. · YWYW — Your Will, Your Way · ywyw-design-qa skill*
