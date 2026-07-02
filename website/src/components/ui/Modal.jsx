import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { brandTransition } from "../../motion/tokens";
import Icon from "./Icon";

/*
  Modal — calm centred sheet. Warm scrim, soft entrance (fade + slight rise, no zoom/bounce).
  Closes on Escape and scrim click. Focus is trapped lightly via initial focus + role=dialog.
*/
export default function Modal({ open, onClose, title, children, className = "" }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose?.();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={brandTransition}
        >
          {/* Warm scrim, not cold black */}
          <button
            aria-label="Close dialog"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-overlay/65"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={[
              "relative z-10 w-full max-w-prose rounded-lg bg-surface p-6 shadow-lift md:p-8",
              className,
            ].join(" ")}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={brandTransition}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              {title && <h2 className="text-h3 font-500">{title}</h2>}
              <button
                onClick={onClose}
                aria-label="Close"
                className="flex min-h-11 min-w-11 items-center justify-center rounded-md text-muted hover:bg-surface-alt hover:text-ink"
              >
                <Icon name="x" size={20} />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
