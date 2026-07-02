/*
  YWYW motion tokens — the ONLY easing/durations used anywhere.
  Source: ywyw-framer-motion skill + 01_CREATIVE_CONSTITUTION.md §8.
  Motion = clarity arriving, not decoration. Reveal, don't perform.
*/
export const EASE = [0.22, 0.61, 0.36, 1];
export const DUR = 0.34;
export const DUR_LG = 0.5; // larger / hero elements

export const brandTransition = { duration: DUR, ease: EASE };
export const brandTransitionLg = { duration: DUR_LG, ease: EASE };

// Scroll reveal: fade + slight rise.
export const reveal = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: DUR, ease: EASE } },
};

// Gentle stagger container + item.
export const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: DUR, ease: EASE } },
};

// Opacity-only fallback for prefers-reduced-motion.
export const revealReduced = {
  hidden: { opacity: 1, y: 0 },
  show: { opacity: 1, y: 0 },
};
