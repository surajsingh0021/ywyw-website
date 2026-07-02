# YWYW — CREATIVE CONSTITUTION
**Your Will, Your Way · ywyw.us**
*The design-craft bible. How every YWYW surface is composed, spaced, coloured, and animated.*
Version 1.0 · Companion to **Master Context** (the "what") and **Brand Guidelines HTML** (the token source of truth)

> This document defines **how we design**, not what the brand is. Attach it — with the Master Context, the logo, and a page brief — to every Claude Design / Claude Code session. Where a token value is needed, the **Brand Guidelines HTML is canonical**; key values are restated here for usability.

---

## 0. The one-line philosophy

**Calm, warm, editorial, and unmistakably human.** Every screen should feel like it was *composed by a person who cares*, for a family that's nervous about a hard topic — never like an AI assembled a template.

The craft bar is a premium studio's; the *aesthetic register* is a warm legacy/wellness editorial brand — **not** a flashy tech-startup. Restraint is the signature. When unsure, remove, don't add.

---

## 1. Design philosophy

1. **Clarity is the feature.** Every layout reduces anxiety. If a family member 55+ would squint, hesitate, or feel sold-to, the design has failed.
2. **Editorial, not templated.** Think considered magazine spread: confident type, intentional asymmetry, generous margins — not centered-hero-plus-three-cards.
3. **Warmth over slickness.** Cream space, soft warm shadows, golden-hour photography. Never cold, never stark, never "corporate SaaS."
4. **Earn the click.** Education leads, the CTA follows. Layouts give room to read before they ask.
5. **Quiet confidence.** No loud gradients, no spectacle motion, no urgency theatre. The design trusts itself.
6. **One idea per section.** Each section does one job. Don't crowd.

---

## 2. Layout & grid

- **Grid:** 12 columns. Max content width **1200px** (text-heavy blocks narrower, ~720–820px; some sections full-bleed).
- **Gutters:** 24px desktop · 16px mobile. **Outer margins:** never below 24px on mobile, 64px+ on desktop.
- **Composition:** favour **intentional asymmetry** — offset images, type that doesn't always center, a strong left edge. Centre only when it genuinely serves calm (e.g., a single focused CTA band).
- **Section rhythm (vertical padding):** 96–128px desktop · 56–72px mobile. Generous breathing room between ideas is mandatory, not optional.
- **Alignment:** establish a baseline and stick to it. Optical alignment beats mechanical when they disagree.
- **Mobile-first:** design the phone layout first; the desktop is the phone given room, not a different design.

---

## 3. White space rules

- **Space is the brand.** Cream (`#FBF6EC`) negative space is a primary design element, not leftover.
- **Spacing scale (4px base) — use ONLY these:** 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128.
- Never hand-pick an off-scale value (no 17px, no 30px). Every gap is a token.
- **Line length:** body text 60–72 characters max. Wider = harder for 45+ eyes.
- **Density:** err toward *under*-filled. If a section feels busy, it is. Cut an element before shrinking the space.

---

## 4. Typography in use

Fonts: **Fraunces** (display/headlines) + **Nunito Sans** (body/UI). *(Scale lives in Master Context §11.)*

Rules:
- Fraunces for **Display, H1–H3, and occasional pull-quotes** only. Warm, literary, legacy feel.
- Nunito Sans for **everything functional** — body, UI, labels, buttons, captions. Never set long body in Fraunces.
- **One display font weight per screen** as the hero voice; supporting heads can step down.
- **Line height:** headlines tight-ish (1.05–1.2), body generous (1.5–1.65) for 45+ readability.
- **Measure + ragged-right** for body; avoid justified text (rivers hurt readability).
- **Numerals as numerals** ("45 minutes"). Sentence case for most UI; reserve all-caps for tiny labels only, with letter-spacing.
- **Hierarchy through size + weight + space**, not through colour tricks or boxes.

---

## 5. Colour application rules

Tokens are canonical in the Brand Guidelines HTML / Master Context §10. *How* to apply them:

- **Roughly 60 / 30 / 10:** ~60% cream + white surfaces · ~30% ink + neutrals (text, structure) · ~10% blue + clay accents.
- **Blue (`#2F6E8F`)** = the action colour: primary buttons, links, focal points. Use it where you want a tap.
- **Clay/Accent (`#C07B3F`)** = *sparingly* — the signature hover, a single warm emphasis, an underline. Clay is seasoning, not a base.
- **Green (`#6E9C7E`)** = growth/legacy cues, secondary actions, quiet supporting accents.
- **Ink (`#3A2E22`)** for text — never pure black. **Muted (`#8A7A66`)** for secondary text.
- **Surfaces:** white cards float on cream; `Surface Alt #F6EFE0` bands a section without a hard line.
- **Borders:** hairline `#E9DFCB` — prefer soft separation (space + tone) over heavy rules.
- **Shadows are warm** (`rgba(58,46,34,.08–.16)`), never cold grey. Soft and low, like afternoon light.
- **Never:** neon, pure black, dark-mode-by-default, aggressive reds as primary, gold/luxury palettes, "AI purple."

---

## 6. Component rules (principles, not just specs)

**Buttons**
- Primary = blue, **warms to clay on hover** (the signature interaction), deeper blue on active. Radius 11–16px, generous padding (≈14×24). Visible focus ring always.
- Secondary = quiet (outline or soft green/neutral fill). One primary action per view — don't compete.
- Label with a verb of progress: "Reserve a free seat," "See how it works." Never "Submit," never "Buy now!" with urgency.

**Cards**
- Warm white surface, 16px radius, soft warm shadow. Separation by **shadow + space**, not hard borders alone.
- One idea per card. Don't build a grid of identical rounded cards just to fill width (a classic AI tell).

**Forms** (critical for 45+)
- Labels **always visible** above the field (never placeholder-only). 16px+ input text. Large touch targets (≥44px).
- Inline, plain-English validation ("That email looks incomplete"), never red-screaming. Clear focus state.
- Ask the minimum. Every extra field costs trust.

**Navigation**
- Calm, uncrowded, sticky-but-quiet. Logo in full colour, clear space respected. Primary CTA may live in the nav, styled as the action.

**Alerts / states**
- Use Success/Warning/Error/Info tokens. Warm, human copy. No alarm-red blocks for routine validation.

---

## 7. Interaction & state philosophy

**Every interactive element is designed in all of its states** — this is what separates a real spec from a pretty picture:

`default · hover · focus (visible ring) · active/pressed · disabled · loading · empty · error · success`

- Hover = gentle warmth/lift, never a jolt.
- Focus = always visible, never removed (45+ keyboard + low-vision users depend on it).
- Loading = quiet (soft skeleton or calm spinner), never a flashy animation.
- Empty states = warm, guiding copy + a clear next step, never a dead end.

---

## 8. Motion philosophy

- **Curve:** `cubic-bezier(.22,.61,.36,1)` · **Duration:** ~`.34s` (longer for larger elements).
- **Reveal, don't perform.** Subtle fade + slight rise on scroll-in. No parallax circus, no bouncy springs, no flashy page transitions.
- Motion should feel like **clarity arriving**, not decoration.
- **Always respect `prefers-reduced-motion`** — collapse to instant, no exceptions.
- One coordinated motion idea per section; don't animate everything.

---

## 9. Photography & art direction

✅ Real families — parents, children, grandparents · warm natural / golden-hour light · hands, conversation, quiet candid moments at home · diverse, authentic, multigenerational.

❌ Stock lawyers, gavels, courtrooms, suits · money piles, briefcases, contract handshakes · cold empty interiors · aggressive close-ups · stark/dark imagery.

Treatment: 16px corners · warm bottom scrim/gradient when text sits over an image (legibility) · gentle warm tint to unify · soft warm shadow. Images should feel *lived-in*, never staged-corporate.

---

## 10. UX philosophy

- **Mobile-first, 45+ comfortable.** Big type, big targets, short paths, no clever-but-confusing patterns.
- **Progressive disclosure:** teach in layers; don't dump everything at once.
- **Always a clear next step** — and the first step is almost always **the free webinar**.
- **Plain-English microcopy** everywhere (see §12). The interface talks like the calm friend.
- **Predictable > novel.** Familiar patterns reduce anxiety; save creativity for tone, type, and art direction, not for re-inventing how a menu works.

---

## 11. Accessibility rules (non-negotiable)

- Contrast **AA**: body text ≥ 4.5:1, large text & UI ≥ 3:1.
- Body text **≥ 16px**; touch targets **≥ 44×44px**.
- **Focus visible** on every interactive element, always.
- **Never colour alone** to carry meaning — pair with icon, text, or shape.
- Honour `prefers-reduced-motion`. Logical heading order. Real alt text. Labelled forms.
- Designed for someone reading on a phone, in bright light, at 55. If it works for them, it works for everyone.

---

## 12. Content & editorial philosophy (UI copy)

- **Plain English, 8th-grade, active voice.** If a lawyer would say it, rewrite it.
- Specific beats vague: "Guardianship for your kids" > "protect your family."
- Confidence **without** urgency. No countdowns, no "act now," no scarcity badges, ever.
- Educational framing first; the ask comes after the value.
- Numerals, Oxford comma, warm and human — never cute, never salesy, never legalese.

---

## 13. What YWYW is NOT — visual anti-patterns 🚫

Reject on sight (these are the "AI-generated / generic" tells):

- Centered hero + subhead + 3 identical feature cards (the universal AI landing page).
- Gradient **blob** backgrounds, mesh gradients, "aurora" glows.
- Excessive **glassmorphism**, frosted everything.
- **Dark mode by default**, neon accents, "AI purple," high-contrast tech aesthetic.
- Random grids of rounded cards to fill space.
- Dribbble-clichés and SaaS templates dressed in brand colours.
- Stock corporate imagery — lawyers, gavels, suits, handshakes, money.
- **Any urgency/scarcity UI** — countdown timers, "only 3 left," pulsing/blinking CTAs, fake "X people viewing."
- Tiny text, low contrast, hidden focus states, placeholder-only forms.
- Spectacle motion — parallax overload, bouncy springs, flashy transitions.

If a layout could belong to any startup, it's wrong. It must look like **YWYW and only YWYW**.

---

## 14. The craft bar

- Hold every screen to a **senior studio** standard of *rigor*: typographic precision, intentional spacing, considered composition, every detail deliberate.
- Translate that rigor into YWYW's register: **warm, calm, editorial, trustworthy** — the premium of a high-end legacy/wellness brand, not the edge of a tech agency.
- The test for every screen: *"Would the calm friend who already did the homework design it this way — for a nervous family, on a phone, about something that matters?"* If yes, ship it. If it feels like a template or a flex, redo it.

---

*Educational service, not a law firm. · YWYW — Your Will, Your Way · Creative Constitution v1.0*
