import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { brandTransition } from "../../motion/tokens";
import Icon from "./Icon";

/*
  Accordion — calm FAQ disclosure. AEO-friendly plain-English answers.
  Smooth height reveal that collapses to instant under reduced motion.
*/
export default function Accordion({ items, className = "" }) {
  const [open, setOpen] = useState(null);
  const reduce = useReducedMotion();

  return (
    <div className={["divide-y divide-line rounded-lg border border-line bg-surface", className].join(" ")}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <h3>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-6 cursor-pointer"
              >
                <span className="font-sans text-h4 font-700 text-ink">{item.q}</span>
                <motion.span
                  className="shrink-0 text-primary"
                  animate={reduce ? undefined : { rotate: isOpen ? 180 : 0 }}
                  transition={brandTransition}
                >
                  <Icon name="chevronDown" size={22} />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  transition={brandTransition}
                  className="overflow-hidden"
                >
                  <p className="measure px-5 pb-6 text-body text-bark-600 md:px-6">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
