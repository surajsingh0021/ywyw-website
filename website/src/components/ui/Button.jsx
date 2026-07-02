import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { brandTransition } from "../../motion/tokens";
import Icon from "./Icon";

/*
  Button — YWYW's signature interactive element.
  Primary: blue → warms to clay on hover → deeper blue on active. Gentle -2px lift + warm shadow
  (NO layout-shifting scale). All states: default / hover / focus / active / disabled / loading.
  Labels are verbs of progress, never "Submit" / "Buy now!".
  Polymorphic: `to` → router Link, `href` → anchor, else <button>.
*/

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-sans font-700 text-button " +
  "min-h-11 transition duration-brand ease-brand select-none cursor-pointer " +
  "disabled:cursor-not-allowed disabled:opacity-100";

const sizes = {
  md: "px-6 py-3", // 24 / 12 → comfortably ≥44px tall
  lg: "px-8 py-4 text-h4",
  sm: "px-4 py-2 min-h-11",
};

const variants = {
  // The signature: blue, warms to clay on hover, deeper blue when pressed.
  primary:
    "bg-primary text-primary-ink hover:bg-primary-hover active:bg-primary-active " +
    "disabled:bg-disabled disabled:text-white/80",
  // Quiet soft-green secondary.
  secondary:
    "bg-secondary/15 text-bark-700 hover:bg-secondary/25 active:bg-secondary/35 " +
    "border border-secondary/40 disabled:bg-disabled/30 disabled:text-muted",
  // Outline on cream.
  outline:
    "bg-surface text-ink border border-line hover:border-primary hover:text-primary " +
    "active:bg-surface-alt disabled:text-muted disabled:border-line",
  // Text-only, for tertiary actions.
  ghost:
    "bg-transparent text-primary hover:text-primary-hover hover:bg-surface-alt active:bg-surface-alt " +
    "disabled:text-muted",
};

function Spinner() {
  // Calm, quiet spinner — never flashy.
  return (
    <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.5" />
      <path d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  href,
  type = "button",
  loading = false,
  disabled = false,
  icon, // icon name shown after label
  iconLeft, // icon name shown before label
  className = "",
  fullWidth = false,
  ...rest
}) {
  const reduce = useReducedMotion();
  const isDisabled = disabled || loading;

  const cls = [
    base,
    sizes[size],
    variants[variant],
    // Warm hover lift shadow comes from the theme's shadow token (never a hard-coded rgba).
    isDisabled ? "" : "hover:shadow-md",
    fullWidth ? "w-full" : "",
    className,
  ].join(" ");

  const hoverAnim = reduce || isDisabled ? undefined : { y: -2 };
  const tapAnim = reduce || isDisabled ? undefined : { y: 0 };

  const inner = (
    <>
      {loading && <Spinner />}
      {!loading && iconLeft && <Icon name={iconLeft} size={18} />}
      <span>{children}</span>
      {!loading && icon && <Icon name={icon} size={18} />}
    </>
  );

  // Router link
  if (to && !isDisabled) {
    const MotionLink = motion(Link);
    return (
      <MotionLink to={to} className={cls} whileHover={hoverAnim} whileTap={tapAnim} transition={brandTransition} {...rest}>
        {inner}
      </MotionLink>
    );
  }

  // External / anchor link
  if (href && !isDisabled) {
    return (
      <motion.a href={href} className={cls} whileHover={hoverAnim} whileTap={tapAnim} transition={brandTransition} {...rest}>
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={cls}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      whileHover={hoverAnim}
      whileTap={tapAnim}
      transition={brandTransition}
      {...rest}
    >
      {inner}
    </motion.button>
  );
}
