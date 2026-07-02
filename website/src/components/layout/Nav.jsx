import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { brandTransition } from "../../motion/tokens";
import Logo from "../ui/Logo";
import Button from "../ui/Button";
import Icon from "../ui/Icon";

/*
  Nav — calm, uncrowded, sticky-but-quiet. Logo in full colour. Primary CTA routes to the webinar.
  Mobile: a calm slide-down sheet (fade + rise, no flashy transition).
*/
const links = [
  { to: "/webinars", label: "Webinars" },
  { to: "/myconsultation", label: "Consultations" },
  { to: "/estate-planning", label: "Estate Planning" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-40 border-b transition-colors duration-brand ease-brand",
        scrolled ? "border-line bg-bg/90 backdrop-blur-sm" : "border-transparent bg-bg",
      ].join(" ")}
    >
      <a href="#main" className="sr-only-focusable absolute left-4 top-3 z-50 rounded-md bg-primary px-4 py-2 text-button font-700 text-primary-ink">
        Skip to content
      </a>
      <nav className="container-ywyw flex items-center justify-between py-3" aria-label="Primary">
        <Logo />

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                [
                  "relative rounded-md px-4 py-2 text-button font-700 transition-colors duration-brand ease-brand",
                  isActive ? "text-primary" : "text-bark-700 hover:text-primary",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId={reduce ? undefined : "nav-underline"}
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-pill bg-accent"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button to="/signin" variant="ghost" size="sm">
            Sign in
          </Button>
          <Button to="/webinars" size="sm" icon="arrowRight">
            Reserve a free seat
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="flex min-h-11 min-w-11 items-center justify-center rounded-md text-ink hover:bg-surface-alt lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <Icon name={open ? "x" : "filter"} size={24} />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="border-t border-line bg-bg lg:hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={brandTransition}
          >
            <div className="container-ywyw flex flex-col gap-1 py-4">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    [
                      "rounded-md px-4 py-3 text-h4 font-700 transition-colors",
                      isActive ? "bg-surface-alt text-primary" : "text-bark-700 hover:bg-surface-alt",
                    ].join(" ")
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-3 flex flex-col gap-3">
                <Button to="/webinars" fullWidth icon="arrowRight">
                  Reserve a free seat
                </Button>
                <Button to="/signin" variant="outline" fullWidth>
                  Sign in
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
