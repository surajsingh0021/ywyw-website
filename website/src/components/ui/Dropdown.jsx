import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { brandTransition } from "../../motion/tokens";
import Icon from "./Icon";

/*
  Dropdown — a quiet disclosure menu (used for "Estate Planning ▾" in the nav).
  Accessible: aria-expanded/haspopup, Escape closes, click-outside closes, focus stays visible.
  Motion: gentle fade + slight rise on the brand ease — reveal, don't perform.
*/
export default function Dropdown({ label, active = false, children, className = "" }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className={["relative", className].join(" ")}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={menuId}
        className={[
          "inline-flex min-h-11 items-center gap-1.5 rounded-md px-4 py-2 text-button font-700",
          "transition-colors duration-brand ease-brand cursor-pointer",
          active || open ? "text-primary" : "text-bark-700 hover:text-primary",
        ].join(" ")}
      >
        {label}
        <motion.span animate={reduce ? undefined : { rotate: open ? 180 : 0 }} transition={brandTransition} className="flex">
          <Icon name="chevronDown" size={16} />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
            transition={brandTransition}
            className="absolute left-0 top-full z-50 mt-2 w-[18rem] rounded-lg border border-line bg-surface p-2 shadow-warm-lg"
            onClick={() => setOpen(false)}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* One row inside the dropdown — small icon + label + quiet supporting note. */
export function DropdownItem({ to, icon, title, note }) {
  return (
    <Link
      to={to}
      className="group flex items-start gap-3 rounded-md p-3 transition-colors duration-brand ease-brand hover:bg-surface-alt"
    >
      {icon && (
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
          <Icon name={icon} size={18} strokeWidth={1.8} />
        </span>
      )}
      <span className="flex flex-col">
        <span className="text-button font-700 text-ink group-hover:text-primary transition-colors duration-brand ease-brand">
          {title}
        </span>
        {note && <span className="mt-0.5 text-small text-bark-600">{note}</span>}
      </span>
    </Link>
  );
}
