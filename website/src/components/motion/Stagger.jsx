import { motion, useReducedMotion } from "framer-motion";
import { staggerContainer, staggerItem, revealReduced } from "../../motion/tokens";

/*
  Stagger — children appear in a gentle sequence (≤0.08s). One motion idea per section.
  Honours prefers-reduced-motion.
*/
export function Stagger({ children, as = "div", className = "", amount = 0.2, ...rest }) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      variants={reduce ? revealReduced : staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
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
