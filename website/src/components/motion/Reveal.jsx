import { motion, useReducedMotion } from "framer-motion";
import { reveal, revealReduced } from "../../motion/tokens";

/*
  Reveal — the default scroll-in: gentle fade + slight rise, fires once.
  Honours prefers-reduced-motion (collapses to instant). See ywyw-framer-motion skill.
*/
export default function Reveal({ children, as = "div", className = "", amount = 0.25, delay = 0, ...rest }) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;
  const variants = reduce ? revealReduced : reveal;

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      transition={delay ? { delay } : undefined}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
