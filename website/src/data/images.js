/*
  Real, royalty-free warm photography (Unsplash) — every URL verified live (HTTP 200).
  Theme: multigenerational families, golden-hour light, candid at-home moments, hands, conversation.
  Each image has a `scene` fallback so a failed load degrades to an on-brand warm gradient,
  never a broken box. (Final art direction is the brand's call — review and swap any shot freely.)
*/
const U = (id, w = 1200, q = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const IMG = {
  // Hero — warm, candid family at home.
  heroFamily: { src: U("1511895426328-dc8714191300", 1400), scene: "family", alt: "A family relaxing together at home in warm light" },

  // Gentle why — parent and child, close and calm.
  parentChild: { src: U("1609220136736-443140cffec6", 1100), scene: "hands", alt: "A parent holding their young child gently" },

  // What you can plan
  willWriting: { src: U("1455390582262-044cdead277a", 900), scene: "plan", alt: "Hands writing calmly at a table" },
  trustFamily: { src: U("1576765608535-5f04d1e3f289", 900), scene: "family", alt: "A family spending unhurried time together" },
  estateHome: { src: U("1556910103-1c02745aae4d", 900), scene: "home", alt: "A warm, lived-in family home" },

  // Full-bleed golden-hour moment.
  goldenField: { src: U("1469474968028-56623f02e42e", 1900, 75), scene: "home", alt: "Golden-hour light over an open landscape" },

  // Why YWYW — conversation / guidance.
  conversation: { src: U("1543342384-1f1350e27861", 1100), scene: "hands", alt: "Two people talking warmly across a table" },

  // Reassurance / About story.
  togetherAtHome: { src: U("1518398046578-8cca57782e17", 1100), scene: "family", alt: "Family members close together at home" },
  grandparents: { src: U("1531983412531-1f49a365ffed", 1100), scene: "family", alt: "An older couple sharing a calm moment" },
  homeWarm: { src: U("1559027615-cd4628902d4a", 1100), scene: "home", alt: "A bright, warm living space" },

  // Sign-in welcome.
  morningHome: { src: U("1484665754804-74b091211472", 1200), scene: "home", alt: "Soft morning light in a family home" },

  // Webinars / learning.
  learning: { src: U("1600880292203-757bb62b4baf", 1100), scene: "plan", alt: "Two people learning together at a laptop" },

  // Team portraits (well-known warm Unsplash headshots).
  team: [
    { src: U("1494790108377-be9c29b29330", 600), scene: "family", alt: "Portrait of a YWYW educator" },
    { src: U("1500648767791-00dcc994a43e", 600), scene: "hands", alt: "Portrait of a YWYW family guide" },
    { src: U("1438761681033-6461ffad8d80", 600), scene: "home", alt: "Portrait of a YWYW webinar host" },
    { src: U("1507003211169-0a1dd7228f2d", 600), scene: "plan", alt: "Portrait of a YWYW care-and-support lead" },
  ],

  // Get Started / segments (small supporting shots).
  newBaby: { src: U("1581579186913-45ac3e6efe93", 800), scene: "hands", alt: "A parent with a newborn" },
  movingHome: { src: U("1518756131217-31eb79b20e8f", 800), scene: "home", alt: "A couple in their new home" },
};
