import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { brandTransition } from "../../motion/tokens";
import useTheme from "../../theme/useTheme";
import Icon from "./Icon";

/*
  ThemeToggle — light ↔ "warm dusk". A quiet icon button (≥44px target) with a gentle
  crossfade between sun and moon on the brand ease. Label always present for AT.
*/
export default function ThemeToggle({ className = "" }) {
  const { dark, toggle } = useTheme();
  const reduce = useReducedMotion();
  const label = dark ? "Switch to the light theme" : "Switch to the dark theme";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={[
        "relative flex min-h-11 min-w-11 items-center justify-center rounded-md text-bark-700",
        "transition-colors duration-brand ease-brand hover:bg-surface-alt hover:text-accent cursor-pointer",
        className,
      ].join(" ")}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? "moon" : "sun"}
          initial={reduce ? { opacity: 0 } : { opacity: 0, rotate: -30 }}
          animate={{ opacity: 1, rotate: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, rotate: 30 }}
          transition={brandTransition}
          className="flex"
        >
          <Icon name={dark ? "moon" : "sun"} size={22} strokeWidth={1.8} />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
