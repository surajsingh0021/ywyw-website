import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { staggerContainer, staggerItem, revealReduced } from "../../motion/tokens";

/*
  Stagger — children appear in a gentle sequence (≤0.08s). One motion idea per section.
  FAIL-SAFE: same rule as Reveal — if the observer never fires, the grid shows anyway.
  A card grid must never render as a blank band. Honours prefers-reduced-motion.
*/
const FAILSAFE_MS = 2500;

export function Stagger({ children, as = "div", className = "", amount = 0.2, ...rest }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount });
  const [failsafe, setFailsafe] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setFailsafe(true), FAILSAFE_MS);
    return () => clearTimeout(t);
  }, []);

  const MotionTag = motion[as] || motion.div;
  const show = reduce || inView || failsafe;

  return (
    <MotionTag
      ref={ref}
      className={className}
      variants={reduce ? revealReduced : staggerContainer}
      initial="hidden"
      animate={show ? "show" : "hidden"}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

export function StaggerItem({ children, as = "div", className = "", ...rest }) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag className={className} variants={reduce ? revealReduced : staggerItem} {...rest}>
      {children}
    </MotionTag>
  );
}
