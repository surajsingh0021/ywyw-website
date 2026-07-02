import { IMG } from "./images";

/*
  Browse Products — the 6 self-selected packages (step 03, "Buy").
  Front-end prototype: real prices, mock checkout, no backend.
  Compliance: every description is educational. We describe what a package contains;
  we NEVER say a package is right for a specific person. Choosing stays with the family,
  and a free webinar or 1-on-1 session is always offered alongside.
*/

export const products = [
  {
    id: "essential-will",
    name: "Essential Will",
    price: 299,
    priceDisplay: "$299",
    img: IMG.willWriting,
    icon: "scroll",
    summary:
      "A guided last will — the document that says who receives what, and who would care for your children.",
    includes: [
      "A last will, completed in one guided session",
      "Guardianship wishes for children, written down clearly",
      "Who-receives-what beneficiary choices",
      "A real person walking you through every screen",
      "Clear words the whole family can read",
    ],
    pathId: "last-will",
    topicId: "wills",
    webinarTopic: "wills",
  },
  {
    id: "financial-power",
    name: "Financial Power Package",
    price: 149.99,
    priceDisplay: "$149.99",
    img: IMG.conversation,
    icon: "creditCard",
    summary:
      "A financial power of attorney — naming someone you trust to handle money matters if you ever couldn't.",
    includes: [
      "A financial power of attorney document",
      "Plain explanations of what your agent can and can't do",
      "Guided session to complete it calmly",
      "Notes you can share with the person you name",
      "Room for your questions, answered by a real person",
    ],
    pathId: "financial-poa",
    topicId: "poa",
    webinarTopic: "poa",
  },
  {
    id: "healthcare-directives",
    name: "Healthcare Directives",
    price: 149,
    priceDisplay: "$149",
    img: IMG.parentChild,
    icon: "heart",
    summary:
      "Health care documents that record your medical wishes and name who may speak for you in a hospital.",
    includes: [
      "A health care directive (living will)",
      "A health care power of attorney",
      "Calm guidance on the choices inside each document",
      "A guided session to complete both",
      "Copies your family can actually understand",
    ],
    pathId: "healthcare-docs",
    topicId: "healthcare",
    webinarTopic: "healthcare",
  },
  {
    id: "foundation-estate",
    name: "Foundation Estate Plan",
    price: 599,
    priceDisplay: "$599",
    img: IMG.estateHome,
    icon: "home",
    summary:
      "The core set, together: a last will plus health care documents and a financial power of attorney.",
    includes: [
      "A last will with guardianship wishes",
      "Health care directive and health care power of attorney",
      "Financial power of attorney",
      "One guided session to complete the whole set",
      "A clear summary page for your family",
    ],
    pathId: "basic-estate",
    topicId: "wills",
    webinarTopic: "wills",
  },
  {
    id: "family-trust",
    name: "Family Trust",
    price: 1499,
    priceDisplay: "$1,499",
    img: IMG.trustFamily,
    icon: "shield",
    summary:
      "A last will paired with a living trust — one way some families hold and pass on what they own.",
    includes: [
      "A revocable living trust, explained as you go",
      "A last will that works alongside the trust",
      "Help retitling what the trust will hold, step by step",
      "A guided session with a real person, start to done",
      "Everyday-words summaries of every document",
    ],
    pathId: "will-living-trust",
    topicId: "trusts",
    webinarTopic: "trusts",
  },
  {
    id: "legacy-wealth",
    name: "Legacy Wealth Plan",
    price: 2499,
    priceDisplay: "$2,499",
    img: IMG.grandparents,
    icon: "sprout",
    summary:
      "The fullest set — trust, will, health and financial documents — for families with more pieces to arrange.",
    includes: [
      "A revocable living trust and supporting will",
      "Health care directive and powers of attorney",
      "Extra time for blended families, property, or a family business",
      "Multiple guided sessions at your pace",
      "A family walkthrough so everyone understands the plan",
    ],
    pathId: "advanced-estate",
    topicId: "trusts",
    webinarTopic: "trusts",
  },
];

export const getProduct = (id) => products.find((p) => p.id === id);

/*
  "Choose your path" — six learning paths on the Estate Planning page.
  Each path is 3 calm steps: ① learn (explainer) → ② a relevant free webinar → ③ the matching package.
  Buying is always available directly; the webinar is encouraged, never required.
*/
export const paths = [
  {
    id: "basic-estate",
    title: "Basic Estate Planning",
    icon: "compass",
    img: IMG.estateHome,
    blurb: "The core pieces — a will, health care documents, and a financial power of attorney — explained from zero.",
    topicIds: ["wills", "probate"],
    productId: "foundation-estate",
    webinarTopic: "wills",
  },
  {
    id: "advanced-estate",
    title: "Advanced Estate Planning",
    icon: "layers",
    img: IMG.grandparents,
    blurb: "For families with more moving pieces — trusts, property, and passing things on across generations.",
    topicIds: ["trusts", "probate"],
    productId: "legacy-wealth",
    webinarTopic: "trusts",
  },
  {
    id: "last-will",
    title: "Last Will",
    icon: "scroll",
    img: IMG.willWriting,
    blurb: "What a will is, what it covers, and how guardianship for children gets written down.",
    topicIds: ["wills", "guardianship"],
    productId: "essential-will",
    webinarTopic: "wills",
  },
  {
    id: "will-living-trust",
    title: "Last Will & Living Trust",
    icon: "shield",
    img: IMG.trustFamily,
    blurb: "How a will and a living trust work together, and why some families use both.",
    topicIds: ["trusts", "wills"],
    productId: "family-trust",
    webinarTopic: "trusts",
  },
  {
    id: "healthcare-docs",
    title: "Health Care Documents",
    icon: "heart",
    img: IMG.parentChild,
    blurb: "The documents that record your medical wishes and name who may speak for you.",
    topicIds: ["healthcare"],
    productId: "healthcare-directives",
    webinarTopic: "healthcare",
  },
  {
    id: "financial-poa",
    title: "Financial Power of Attorney",
    icon: "creditCard",
    img: IMG.conversation,
    blurb: "Naming someone you trust to handle money matters if you ever couldn't — calmly explained.",
    topicIds: ["poa"],
    productId: "financial-power",
    webinarTopic: "poa",
  },
];

export const getPath = (id) => paths.find((p) => p.id === id);
