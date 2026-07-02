# CLAUDE.md — YWYW project brain

> **Read this first, every session.** This is the index + the rules for the whole YWYW project.
> **YWYW (Your Will, Your Way)** = a calm, warm, trustworthy **estate-planning education** brand for everyday families. **Not a law firm. We educate, never advise.**

---

## 📚 Read these before doing anything

1. **`00_MASTER_CONTEXT.md`** — the brand brain: story, audience, voice, business model, compliance, colour/type tokens. *(The "what".)*
2. **`01_CREATIVE_CONSTITUTION.md`** — design craft: grid, spacing, components, all states, **motion**, art direction, anti-patterns. *(The "how we design".)*
3. **`02_AGENCY_PROMPT.md`** — the agency standard + "reject on sight" rules.
4. **`03_SITEMAP.md`** — the 8 pages to build (the scope).
5. **`BRAND_GUIDELINES.html`** — **canonical** colour tokens, typography, components. *(If a value ever conflicts, this file wins.)*
6. **`MASTER_BUILD_PROMPT.md`** — the build instruction for the website.

---

## 🔒 Locked rules (never break)

- **Not a law firm. Educate, never advise.** No legal/tax/investment advice; no product recommendation to an individual.
- **No fear / urgency / scarcity / countdowns.** Calm beats urgent. No "act now," no "what if you die tomorrow."
- **Plain English, 8th-grade, warm** — the "calm friend who already did the homework." Never the lawyer, never the salesperson.
- **Warm system:** soft blue + soft green + clay on cream. **Fraunces** headlines, **Nunito Sans** body. Logo always full-colour, never recoloured.
- **45+ accessibility:** AA contrast, ≥16px body, ≥44px targets, focus always visible, never colour-alone.
- **Every CTA routes to a free webinar or a 1-on-1 session.**

---

## 📌 Compliance one-liner (apply to ALL copy you write)

> *"YWYW educates, it never advises. No legal/tax/investment advice, no product recommendation to an individual, no urgency/scarcity/countdowns, no fear-of-death framing. We are not a law firm. Every CTA routes to a free webinar or a 1-on-1 session."*

Never invent statistics, client counts, or testimonials — use clearly-labelled placeholders (e.g. `[stat placeholder]`).

---

## 🛠️ How to build in this repo

- Build a **front-end prototype only**: React + Tailwind, **mock data**. **No backend, auth, database, or payments** — stub/mock them.
- Follow the **Creative Constitution + Agency Prompt** exactly. **Reject AI-generic / templated / SaaS** layouts.
- Scope = the **8 pages** in `03_SITEMAP.md`. *(Packages, Dashboard, Admin, the "Guide Me" widget = later phases.)*
- Build the site inside a **`website/`** subfolder so code and reference docs don't mix.
- One design system across all pages: shared components, the 4px spacing scale, named colour tokens, the type scale, motion on `cubic-bezier(.22,.61,.36,1)` ~`.34s`.

---

## 🗂️ File map

| Need | File |
|---|---|
| Brand & strategy, voice, compliance | `00_MASTER_CONTEXT.md` |
| Design, motion, components, states | `01_CREATIVE_CONSTITUTION.md` |
| Agency standard + reject rules | `02_AGENCY_PROMPT.md` |
| The 8 pages (scope) | `03_SITEMAP.md` |
| Tokens (canonical source) | `BRAND_GUIDELINES.html` |
| Build instruction | `MASTER_BUILD_PROMPT.md` |
| Logo assets | `logo/` |
| The built website | `website/` *(created during the build)* |

---

## ➕ Adding new skills / docs (how to grow this brain)

- **Design, motion, components, states** are already in `01_CREATIVE_CONSTITUTION.md`. To go deeper, **expand that file** first.
- For a **big new area** (e.g. a detailed motion & micro-interaction spec, an illustration/icon system, an email-design system, an SEO/AEO spec) → add a **new focused file** (e.g. `04_MOTION_SPEC.md`) and **add one line to the "Read these" list above** pointing to it.
- Keep docs **separate and focused** — never merge them into one mega-file. **This CLAUDE.md is the index that ties them together.**
- *(Real Claude Code Skills)* Agent Skills live in **`.claude/skills/<name>/SKILL.md`** and are **auto-discovered** — Claude reads each skill's description at startup and uses it when relevant. You do **not** need to list them here. (For a skill with scripts, keep its `scripts/` folder with it; some need Python installed.)

---

## 🧩 Skills usage rules (IMPORTANT)

Any Agent Skill in `.claude/skills/` is auto-used when its description matches the task. For YWYW, skills must **never override the locked brand system**:

- ✅ **Allowed:** generic **UX, accessibility, performance, responsive, stack/implementation (React/Tailwind), SEO/AEO, and pre-delivery QA** help.
- ⛔ **Not allowed:** using **any** skill to **choose or change YWYW's visual identity** — style, colour palette, typography, or fonts. Those come **only** from the brand brain (`00_MASTER_CONTEXT.md`, `01_CREATIVE_CONSTITUTION.md`, `BRAND_GUIDELINES.html`). A generic "design-system / style / palette / font" generator must **not** decide YWYW's look.
- If a skill suggests anything the Creative Constitution bans — glassmorphism, dark mode, neon, generic SaaS templates, urgency UI — **ignore it.** The brand brain always wins.

---

*Educational service, not a law firm. · YWYW — Your Will, Your Way*
