import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { reveal, revealReduced } from "../../motion/tokens";

/*
  Reveal — the default scroll-in: gentle fade + slight rise, fires once.
  FAIL-SAFE: content must never stay invisible. If the IntersectionObserver hasn't
  fired within a short window (scroll racing, odd zoom/DPI, anything), we show the
  content anyway — off-screen sections simply appear without the animation.
  Honours prefers-reduced-motion (collapses to instant). See ywyw-framer-motion skill.
*/
const FAILSAFE_MS = 2500;

export default function Reveal({ children, as = "div", className = "", amount = 0.25, delay = 0, ...rest }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount });
  const [failsafe, setFailsafe] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setFailsafe(true), FAILSAFE_MS);
    return () => clearTimeout(t);
  }, []);

  const MotionTag = motion[as] || motion.div;
  const variants = reduce ? revealReduced : reveal;
  const show = reduce || inView || failsafe;

  return (
    <MotionTag
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      animate={show ? "show" : "hidden"}
      transition={delay ? { delay } : undefined}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
