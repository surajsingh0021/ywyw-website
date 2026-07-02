# YWYW — Your Will, Your Way (front-end prototype)

A high-fidelity, **front-end-only** prototype of the 8-page YWYW site. React + Vite + Tailwind +
Framer Motion, **mock data**, no backend. Educational service, not a law firm.

> Built to the brand brain in the parent folder: `00_MASTER_CONTEXT.md`, `01_CREATIVE_CONSTITUTION.md`,
> `02_AGENCY_PROMPT.md`, `03_SITEMAP.md`, and the canonical `BRAND_GUIDELINES.html`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to /dist
```

## The 8 pages (+ states)

| Route | Page |
|---|---|
| `/` | Home — hero → gentle why → how it works → what you can plan → who it's for → why YWYW → webinar CTA → reassurance → FAQ |
| `/webinars` | Webinars — search + filters, card grid, loading skeletons, **empty state**, reserve confirmation modal |
| `/myconsultation` | Consultations — session types, mock day/time booking, success state, `[pricing placeholder]` |
| `/estate-planning` | Educational hub — topic explorer (tabs), plain-English explainers, links to webinars |
| `/about` | Mission, story, **Finlitcy** partnership, values, team placeholder cards |
| `/contact` | Calm contact form — validation, loading, success states |
| `/signin` | Combined auth — sign in / sign up toggle, OTP verify, forgot-password, every form state |
| `/get-started` | Warm "where are you starting?" chooser → one clear next step |
| `*` | On-brand calm 404 |

Shared **Nav** + **Footer** (compliance line) on every page, plus a privacy-first **cookie consent**.

## Design system

- **Tokens** wired in `tailwind.config.js` (canonical source: `BRAND_GUIDELINES.html`). The Tailwind
  spacing scale is locked to the brand 4px set, so off-system values aren't possible.
- **Colours:** soft blue `#2F6E8F`, clay `#C07B3F` (signature hover), green `#6E9C7E`, cream `#FBF6EC`,
  ink `#3A2E22`. Never neon / dark-mode / pure black.
- **Type:** Fraunces (display) + Nunito Sans (body), brand type scale.
- **Motion** (`src/motion/`, `src/components/motion/`): one easing `cubic-bezier(.22,.61,.36,1)` ~0.34s,
  gentle reveal + stagger, hover lift (no scale), **honours `prefers-reduced-motion`** everywhere.
- **Components** (`src/components/ui/`): Button (signature blue→clay), Card, Section, Field set,
  Tabs, Modal, Skeleton, Accordion, Badge, Alert, Icon, Logo, WarmImage.

## Accessibility (built for 45+)

AA-minded contrast, ≥16px body, ≥44px touch targets, always-visible focus rings, labels above every
field, meaning never carried by colour alone, logical heading order, skip-to-content link.

## Notes for the developer

- `WarmImage` is an honest on-brand **placeholder** for real-family, golden-hour photography (we never
  use stock lawyers/gavels). Swap in real photos later.
- All auth, booking, reservation, and contact submits are **mocked** (setTimeout) — wire to a real
  backend later. No data leaves the browser.
- Open decisions are shown as labelled placeholders (`[pricing placeholder]`); promise duration is
  set to **45 minutes** throughout.
