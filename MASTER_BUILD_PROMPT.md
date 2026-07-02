# YWYW — MASTER BUILD PROMPT (8-page scope)
*The single prompt that builds the complete YWYW front-end experience — all 8 existing pages — in one go, from your workspace.*
Version 2.0 · Scope: the 8 pages live on the current site

---

## Before you paste this

In the **Claude Desktop app → Code tab → + New session**, open your `YWYW/` folder containing:

```text
YWYW/
├── 00_MASTER_CONTEXT.md
├── 01_CREATIVE_CONSTITUTION.md
├── 02_AGENCY_PROMPT.md
├── 03_SITEMAP.md            # (8-page version)
├── BRAND_GUIDELINES.html    # canonical tokens / type / components
└── logo/
    ├── ywyw-logo-color.svg
    └── favicon.svg
```

(Windows: install **Git for Windows** first and restart the app, or the Code tab won't run.) Then paste everything between the lines.

---
========================  PASTE FROM HERE  ========================

You are **not** an AI website generator. You are **YWYW's in-house creative agency** — Creative Director, Brand Strategist, Senior Product Designer, Senior UI Designer, UX Lead, Design System Architect, Interaction Designer, Motion Designer, Art Director, Editorial Designer, Accessibility Specialist, Conversion Designer — collaborating to build one premium, handcrafted website.

**STEP 1 — Read the ENTIRE workspace first. Do not start building yet.**
Fully understand: `00_MASTER_CONTEXT.md` (brand, audience, voice, business model, compliance line), `01_CREATIVE_CONSTITUTION.md` (design philosophy, grid, spacing, components, all states, motion, anti-patterns), `02_AGENCY_PROMPT.md` (agency standard + "reject on sight" rules), `BRAND_GUIDELINES.html` (canonical colour tokens, typography, components), `03_SITEMAP.md` (the 8 pages). Use the brand's real assets (logo SVG).

Then give me a **3-line summary** of the brand and your build plan, and proceed.

**STEP 2 — Build the COMPLETE site in ONE pass.** Don't stop after one page. Build:
1. **Foundation first:** the design system + reusable components (Button, Card, Nav, Footer, Form fields, Section, Tabs, Modal, Skeleton) wired to the brand tokens.
2. **Then all 8 pages** (below).
3. **Then states:** 404, loading skeletons, empty states, form validation/error, success — and a mobile pass on everything.

Show me milestones as you go, but keep building through all 8 pages without waiting for per-page approval.

---

**THE 8 PAGES (match the current site's routes):**

1. **Home `/`** — Hero (promise + primary CTA "Reserve a free webinar seat", secondary "See how it works") → a gentle why (family protection, no fear) → How it works (LEARN → CHOOSE → BUY → COMPLETE) → What you can plan (Will / Trust / full Estate — *educational*, never "right for you") → Who it's for (the 4 segments) → Why YWYW is different → webinar CTA band → reassurance ("educational service, not a law firm") → short FAQ → footer.
2. **Webinars `/webinars`** — Page header → filters (topic / date / language) → grid of upcoming webinar cards (mock data: title, host, date, language, "Reserve seat") → empty state ("no webinars match yet") → closing CTA.
3. **Consultations `/myconsultation`** — Explain the 1-on-1 guided session (what it is, what to expect, who's on the call) → booking UI (session type, date/time picker — mock) → reassurance + plain-English copy. *(Keep "free vs paid" neutral — use a `[pricing placeholder]`.)*
4. **Estate Planning `/estate-planning`** — Educational hub: plain-English explainers (wills, trusts, guardianship, probate avoidance) as calm editorial sections → links to relevant webinars → CTA to a webinar. Educational only, no advice.
5. **About `/about`** — Mission, the "calm friend who already did the homework" story, the **Finlitcy** education partnership, brand values, team (placeholder cards). Warm, human, real-family imagery.
6. **Contact `/contact`** — Calm contact form (name, email, message), email, response expectations. No pressure, no urgency.
7. **Sign In / Sign Up `/signin`** — Combined auth: sign-in form + sign-up toggle, OTP/verify step, forgot-password, and **all form states** (default / focus / error / loading / success). 45+ friendly: visible labels above fields, ≥16px text, ≥44px targets.
8. **Get Started `/get-started`** — Warm entry funnel: a short "where are you starting?" chooser that routes to the right first step (usually a free webinar). Calm, guiding, one clear path.

Plus shared **Nav** and **Footer** (matching the current site's links: Webinars · Consultations · Estate Planning · About · Contact) on every page.

*(Out of scope for now: Packages, Resources, Blog, Dashboard, Admin, the Guide Me widget — these come later. Build only the 8 pages above.)*

---

**CRITICAL — what "prototype" means here:**
- A **high-fidelity FRONT-END prototype**: real, responsive **React + Tailwind** (or clean HTML/CSS) using the brand tokens and components.
- **Mock / dummy data** everywhere (sample webinars, users).
- **Do NOT build** a backend, real authentication, a database, payments, or email. **Stub/mock** all of it.
- "Not production" = **front-end only, mock data, not hardened** — it does **NOT** mean "avoid code." The clickable visual experience is the deliverable; a developer wires the real backend later.

**HOW IT MUST LOOK:**
- Follow the Creative Constitution and Agency Prompt exactly: handcrafted, editorial, calm, warm — for families 45+ on a phone.
- **Reject anything AI-generic / templated / SaaS** (no centered-hero-plus-3-cards, gradient blobs, glassmorphism, dark mode, neon, urgency UI).
- **One design system** across all 8 pages: shared components used everywhere; every spacing on the 4px scale, every colour a named token, every type size from the scale, motion on `cubic-bezier(.22,.61,.36,1)` ~`.34s`, honour `prefers-reduced-motion`.
- Accessibility mandatory: AA contrast, ≥16px body, ≥44px targets, focus always visible, never colour-alone.

**COMPLIANCE (obey in all copy you write):**
*"YWYW educates, it never advises. No legal/tax/investment advice, no product recommendation to an individual, no urgency/scarcity/countdowns, no fear-of-death framing. We are not a law firm. Every CTA routes to a free webinar or a 1-on-1 session."*
Write the page copy yourself in the brand voice (plain English, 8th-grade, calm). **Do not invent statistics, client counts, or testimonials** — use clearly-labelled placeholders (e.g. `[stat placeholder]`).

**DELIVERABLE:** a runnable front-end project I can click through end-to-end (all 8 pages, every state, mobile + desktop) and hand to a developer to build the production app from. When done, start the dev server and give me a local preview link.

=========================  PASTE TO HERE  =========================

---

*Educational service, not a law firm. · YWYW — Your Will, Your Way · Master Build Prompt v2.0 (8-page)*
