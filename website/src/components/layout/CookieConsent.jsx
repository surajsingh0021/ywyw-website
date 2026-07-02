import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { brandTransition } from "../../motion/tokens";
import Button from "../ui/Button";
import Icon from "../ui/Icon";

/*
  Cookie consent — privacy-first, decline-non-essential by default. Calm, no dark patterns,
  no pre-ticked boxes, equal visual weight for both choices. (Front-end only; stores a flag.)
*/
const KEY = "ywyw-consent";

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) {
        const t = setTimeout(() => setOpen(true), 900);
        return () => clearTimeout(t);
      }
    } catch {
      /* private mode — just skip */
    }
  }, []);

  const choose = (value) => {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* ignore */
    }
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 p-4"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={brandTransition}
        >
          <div className="container-ywyw">
            <div className="flex flex-col gap-4 rounded-lg border border-line bg-surface p-5 shadow-md md:flex-row md:items-center md:justify-between md:p-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 text-secondary">
                  <Icon name="shield" size={22} />
                </span>
                <p className="measure text-body text-bark-700">
                  We use only the cookies needed to run the site. We'll add analytics cookies just for
                  understanding what's helpful, and only if you say yes. You can change your mind anytime.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Button variant="outline" size="sm" onClick={() => choose("essential")}>
                  Only essential
                </Button>
                <Button size="sm" onClick={() => choose("all")}>
                  Accept all
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
