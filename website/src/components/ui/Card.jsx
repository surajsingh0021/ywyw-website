import { motion, useReducedMotion } from "framer-motion";
import { brandTransition } from "../../motion/tokens";

/*
  Card — warm white surface, 16px radius, soft warm shadow. Separation by shadow + space,
  not hard borders. One idea per card. Optional gentle hover lift for interactive cards.
*/
export default function Card({
  children,
  className = "",
  interactive = false,
  as = "div",
  ...rest
}) {
  const reduce = useReducedMotion();
  const cls = [
    "bg-surface rounded-lg shadow-warm border border-line/70 p-6 md:p-8",
    // Hover shadow via the theme token so it deepens correctly in dark.
    interactive ? "cursor-pointer transition duration-brand ease-brand hover:shadow-[var(--shadow-hover)]" : "",
    className,
  ].join(" ");

  if (interactive) {
    const MotionTag = motion[as] || motion.div;
    return (
      <MotionTag
        className={cls}
        whileHover={reduce ? undefined : { y: -4 }}
        transition={brandTransition}
        {...rest}
      >
        {children}
      </MotionTag>
    );
  }

  const Tag = as;
  return (
    <Tag className={cls} {...rest}>
      {children}
    </Tag>
  );
}
