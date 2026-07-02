/*
  Shared editorial content — copy written in the YWYW voice (clear, everyday words; 8th-grade; warm).
  No advice, no urgency, no invented stats. Placeholders are clearly labelled.
  Note: the literal phrase "plain English" is retired from visible copy — the style stays, the words go.
*/

// The four-step journey (Master Context §5).
export const steps = [
  {
    id: "learn",
    n: "01",
    title: "Learn",
    icon: "book",
    to: "/webinars",
    linkLabel: "Browse free webinars",
    body: "Join a free webinar and hear estate planning explained in clear, everyday words. No commitment, no pressure.",
  },
  {
    id: "choose",
    n: "02",
    title: "Choose",
    icon: "compass",
    to: "/estate-planning",
    linkLabel: "Explore your path",
    body: "When you're ready, pick the option that fits your family — a will, a trust, or a full estate plan.",
  },
  {
    id: "buy",
    n: "03",
    title: "Buy",
    icon: "tag",
    to: "/products",
    linkLabel: "See the packages",
    body: "Browse clearly priced packages and check out when it suits you. No surprise fees, no four-figure attorney bill.",
  },
  {
    id: "complete",
    n: "04",
    title: "Complete",
    icon: "checkCircle",
    to: "/myconsultation",
    linkLabel: "How the session works",
    body: "Finish in one guided session — a real person walks you through every screen, start to done.",
  },
];

// What you can plan — educational, never "right for you".
export const planTypes = [
  {
    id: "will",
    title: "A will",
    icon: "scroll",
    body: "Names who receives what, and who looks after children. Many families start here. We explain how it works — you decide if it fits.",
  },
  {
    id: "trust",
    title: "A trust",
    icon: "shield",
    body: "A way some families hold and pass on what they own. Our webinar explains the difference between a will and a trust, simply.",
  },
  {
    id: "estate",
    title: "A full estate plan",
    icon: "home",
    body: "The bigger picture — documents that work together for your wishes, your family, and your home. Learn what's involved, no jargon.",
  },
];

// The four audience segments (Master Context §6).
export const segments = [
  {
    id: "new-families",
    title: "New families",
    icon: "heart",
    trigger: "A new baby at home",
    concern: "“Who would raise our kids if we couldn't?” We start with guardianship, in everyday words.",
  },
  {
    id: "movers",
    title: "Life-event movers",
    icon: "home",
    trigger: "A new home or marriage",
    concern: "Big changes mean paperwork. We help you understand what to line up with your new chapter.",
  },
  {
    id: "mid-career",
    title: "Mid-career",
    icon: "compass",
    trigger: "“I've meant to do this for years”",
    concern: "Finally getting it off the list — calmly, at your pace, without it taking over a weekend.",
  },
  {
    id: "pre-retirees",
    title: "Pre-retirees",
    icon: "sprout",
    trigger: "Thinking about legacy",
    concern: "Passing what you've built to the people you love, cleanly and clearly.",
  },
];

// Why YWYW is different.
export const differentiators = [
  {
    title: "Education first, always",
    icon: "book",
    body: "Every path starts with learning — a free webinar — not a sales pitch. You decide what's next once it makes sense.",
  },
  {
    title: "Clear words, never legalese",
    icon: "compass",
    body: "If a lawyer would say it, we rewrite it. We're the calm friend who already did the homework.",
  },
  {
    title: "A real person on the call",
    icon: "users",
    body: "Not a form to fill out alone. When you complete a plan, someone guides you through every screen.",
  },
  {
    title: "Calm by design",
    icon: "heart",
    body: "No countdowns, no scare tactics, no pressure. Just clear information and a clear next step.",
  },
];

// Homepage FAQ (AEO-friendly, jargon-free answers).
export const faqs = [
  {
    q: "Is YWYW a law firm?",
    a: "No. YWYW is an educational service. We explain estate planning in clear, everyday words and guide you to the right next step — a free webinar, a 1-on-1 session, or a package you choose yourself. We don't give legal, tax, or investment advice.",
  },
  {
    q: "Do I have to pay to learn?",
    a: "No. Our webinars are free. They're where most families start. You only choose a plan later if and when it feels right for you.",
  },
  {
    q: "Can I buy a package without attending a webinar first?",
    a: "Yes. Packages are open to everyone, and every price is listed plainly on the Browse Products page. Webinars are encouraged because they make the choice easier — but they're never required.",
  },
  {
    q: "Will someone tell me which plan I should get?",
    a: "We won't recommend a specific product to you personally — that wouldn't be right for an educational service. Instead, we explain the options clearly so you can decide, and a real person can answer your questions along the way.",
  },
  {
    q: "How long does it take to complete a plan?",
    a: "Once you're ready, plans are completed in a single guided session — about 45 minutes — with a real person walking you through each screen.",
  },
  {
    q: "What if I'm not ready to do anything yet?",
    a: "That's completely fine. Come to a free webinar, learn at your own pace, and decide later. There's no pressure and no deadline here.",
  },
  {
    q: "Is this available in other languages?",
    a: "We're starting in English, with Spanish webinars rolling out, and more languages planned. You'll see the language listed on each webinar.",
  },
];

// Estate-planning hub topics (educational explainers).
// Each topic links out to its matching package (self-selected, never recommended to an individual).
export const estateTopics = [
  {
    id: "wills",
    title: "Wills, explained simply",
    shortLabel: "Wills",
    icon: "scroll",
    summary: "What a will is, what it can cover, and the words you'll hear along the way.",
    points: [
      "A will is a document that says who receives what.",
      "It can also name a guardian for your children.",
      "We explain how it works — we never tell you whether you need one.",
    ],
    webinar: "Wills 101: what a will actually does",
    webinarTopic: "wills",
    productId: "essential-will",
  },
  {
    id: "trusts",
    title: "Trusts, without the jargon",
    shortLabel: "Trusts",
    icon: "shield",
    summary: "Trustee, beneficiary, grantor — the vocabulary, translated.",
    points: [
      "A trust is one way families hold and pass on what they own.",
      "There are different kinds; our webinar compares them simply.",
      "Educational only — we won't say a trust is right for you.",
    ],
    webinar: "Trust basics: the words behind the document",
    webinarTopic: "trusts",
    productId: "family-trust",
  },
  {
    id: "guardianship",
    title: "Guardianship for your kids",
    shortLabel: "Guardianship",
    icon: "heart",
    summary: "How families decide who would raise their children, and how to write it down.",
    points: [
      "Guardianship is about who cares for your children if you can't.",
      "It's often the first thing new parents want to sort out.",
      "We walk through how the choice gets recorded.",
    ],
    webinar: "Guardianship: who raises your kids if you can't",
    webinarTopic: "guardianship",
    productId: "essential-will",
  },
  {
    id: "probate",
    title: "Avoiding probate",
    shortLabel: "Probate",
    icon: "compass",
    summary: "What 'probate' means and why families ask how to avoid it.",
    points: [
      "Probate is the court process that can follow after someone passes.",
      "Some families plan to make it simpler for their loved ones.",
      "We explain the idea — the choices stay yours.",
    ],
    webinar: "Avoiding probate: what it is and why families ask",
    webinarTopic: "probate",
    productId: "foundation-estate",
  },
  {
    id: "healthcare",
    title: "Health care documents",
    shortLabel: "Health care",
    icon: "heart",
    summary: "The papers that record your medical wishes and name who may speak for you.",
    points: [
      "A health care directive writes down your medical wishes in advance.",
      "A health care power of attorney names who may speak with doctors for you.",
      "We explain both calmly — what they do, and the words inside them.",
    ],
    webinar: "Health care documents, calmly explained",
    webinarTopic: "healthcare",
    productId: "healthcare-directives",
  },
  {
    id: "poa",
    title: "Financial power of attorney",
    shortLabel: "Financial POA",
    icon: "creditCard",
    summary: "Naming someone you trust to handle money matters if you ever couldn't.",
    points: [
      "A financial power of attorney lets someone you choose act on money matters.",
      "You decide how much they can do, and when it starts.",
      "We translate the terms — agent, principal, durable — into everyday words.",
    ],
    webinar: "Financial power of attorney: what it covers",
    webinarTopic: "poa",
    productId: "financial-power",
  },
];

// About — brand values.
export const values = [
  { title: "Warmth", icon: "heart", body: "We meet families where they are, with patience and plain words." },
  { title: "Clarity", icon: "compass", body: "We remove the jargon. Clear beats clever, every time." },
  { title: "Trust", icon: "shield", body: "We educate honestly and never pressure. You stay in control." },
  { title: "Inclusion", icon: "users", body: "Estate planning for every family, income, and language." },
];

// About — team placeholder cards (no invented people).
export const team = [
  { name: "[Team member placeholder]", role: "Education lead", scene: "family" },
  { name: "[Team member placeholder]", role: "Family guide", scene: "hands" },
  { name: "[Team member placeholder]", role: "Webinar host", scene: "home" },
  { name: "[Team member placeholder]", role: "Care & support", scene: "plan" },
];

// Get Started chooser options.
export const startPaths = [
  {
    id: "new-baby",
    label: "We just had a baby",
    icon: "heart",
    note: "Let's start with guardianship — who would care for your child.",
    webinar: "Guardianship: who raises your kids if you can't",
  },
  {
    id: "big-change",
    label: "Life just changed (home, marriage)",
    icon: "home",
    note: "We'll help you understand what to line up with your new chapter.",
    webinar: "Wills 101: what a will actually does",
  },
  {
    id: "been-meaning",
    label: "I've been meaning to do this",
    icon: "compass",
    note: "A calm Wills 101 webinar is a gentle place to begin.",
    webinar: "Wills 101: what a will actually does",
  },
  {
    id: "legacy",
    label: "I'm thinking about legacy",
    icon: "sprout",
    note: "See how the pieces of an estate plan fit together.",
    webinar: "Estate planning for pre-retirees: passing things on cleanly",
  },
  {
    id: "just-curious",
    label: "I'm just learning for now",
    icon: "book",
    note: "Perfect. Browse free webinars and go at your own pace.",
    webinar: null,
  },
];

// Consultation session types. The intro chat is free (no pressure to start);
// other pricing stays a labelled placeholder until finance confirms.
export const consultTypes = [
  {
    id: "intro",
    title: "Intro chat",
    durationMin: 20,
    price: "Free",
    body: "A relaxed first conversation to answer your questions and point you to the right webinar or next step.",
  },
  {
    id: "guided",
    title: "Guided planning session",
    durationMin: 45,
    price: "[pricing placeholder]",
    body: "A real person walks you through completing your plan, one screen at a time, from start to done.",
  },
  {
    id: "family",
    title: "Family session",
    durationMin: 45,
    price: "[pricing placeholder]",
    body: "Bring the people involved. We'll go at a calm pace so everyone understands the plan together.",
  },
];
