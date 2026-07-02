import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { brandTransition } from "../../motion/tokens";
import Logo from "../ui/Logo";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import Dropdown, { DropdownItem } from "../ui/Dropdown";
import ThemeToggle from "../ui/ThemeToggle";

/*
  Nav — one calm, well-spaced row. Sticky-but-quiet.
  Left: logo (mark + wordmark, no tagline) · primary links (Webinars · Consultations · Estate Planning ▾ · About).
  Right: quiet utilities (EN · theme toggle) then Sign in (text link) + Sign up (primary).
  Utilities are visually lighter than the primary nav. Mobile: hamburger sheet; theme toggle stays reachable.
*/
const links = [
  { to: "/webinars", label: "Webinars" },
  { to: "/myconsultation", label: "Consultations" },
];

const afterDropdownLinks = [{ to: "/about", label: "About" }];

const estateMenu = [
  {
    to: "/estate-planning",
    icon: "book",
    title: "Learning Path",
    note: "Explainers, topics, and a path that fits your family",
  },
  {
    to: "/products",
    icon: "tag",
    title: "Browse Products",
    note: "Six clearly priced packages — view and buy anytime",
  },
];

function LanguageMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Choose language — English selected"
        className="inline-flex min-h-11 items-center gap-1 rounded-md px-2 py-2 text-small font-700 text-bark-600 transition-colors duration-brand ease-brand hover:text-primary cursor-pointer"
      >
        EN
        <Icon name="chevronDown" size={13} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={brandTransition}
            className="absolute right-0 top-full z-50 mt-2 w-[14rem] rounded-lg border border-line bg-surface p-2 shadow-warm-lg"
          >
            <p className="flex items-center justify-between rounded-md bg-surface-alt px-3 py-3 text-button font-700 text-ink">
              English <Icon name="check" size={16} className="text-success" />
            </p>
            <p className="px-3 py-3 text-button font-600 text-muted">
              Español <span className="text-small font-400">— coming soon</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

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

  const estateActive = location.pathname.startsWith("/estate-planning") || location.pathname.startsWith("/products");

  const navLinkCls = ({ isActive }) =>
    [
      "relative rounded-md px-4 py-2 text-button font-700 transition-colors duration-brand ease-brand",
      isActive ? "text-primary" : "text-bark-700 hover:text-primary",
    ].join(" ");

  const underline = (isActive) =>
    isActive && (
      <motion.span
        layoutId={reduce ? undefined : "nav-underline"}
        className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-pill bg-accent"
      />
    );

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
      <nav className="container-ywyw flex items-center justify-between gap-6 py-3" aria-label="Primary">
        {/* Left: logo + primary links */}
        <div className="flex items-center gap-8">
          <Logo />
          <div className="hidden items-center gap-2 lg:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={navLinkCls}>
                {({ isActive }) => (
                  <>
                    {l.label}
                    {underline(isActive)}
                  </>
                )}
              </NavLink>
            ))}

            <Dropdown label="Estate Planning" active={estateActive}>
              {estateMenu.map((m) => (
                <DropdownItem key={m.to} {...m} />
              ))}
            </Dropdown>

            {afterDropdownLinks.map((l) => (
              <NavLink key={l.to} to={l.to} className={navLinkCls}>
                {({ isActive }) => (
                  <>
                    {l.label}
                    {underline(isActive)}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Right: quiet utilities, then auth */}
        <div className="hidden items-center gap-2 lg:flex">
          <LanguageMenu />
          <ThemeToggle />
          <span aria-hidden="true" className="mx-2 h-6 w-px bg-line" />
          <Link
            to="/signin"
            className="inline-flex min-h-11 items-center rounded-md px-3 py-2 text-button font-700 text-bark-700 transition-colors duration-brand ease-brand hover:text-primary"
          >
            Sign in
          </Link>
          <Button to="/signin?mode=signup" size="sm">
            Sign up
          </Button>
        </div>

        {/* Mobile: theme toggle stays reachable + menu button */}
        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            className="flex min-h-11 min-w-11 items-center justify-center rounded-md text-ink hover:bg-surface-alt"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <Icon name={open ? "x" : "menu"} size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-line bg-bg lg:hidden"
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

              {/* Estate Planning group */}
              <p className="mt-2 px-4 text-small font-800 uppercase tracking-[0.14em] text-muted">Estate Planning</p>
              {estateMenu.map((m) => (
                <NavLink
                  key={m.to}
                  to={m.to}
                  className={({ isActive }) =>
                    [
                      "flex items-center gap-3 rounded-md px-4 py-3 text-h4 font-700 transition-colors",
                      isActive ? "bg-surface-alt text-primary" : "text-bark-700 hover:bg-surface-alt",
                    ].join(" ")
                  }
                >
                  <Icon name={m.icon} size={20} className="text-primary" />
                  {m.title}
                </NavLink>
              ))}

              {afterDropdownLinks.map((l) => (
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

              <div className="mt-2 flex items-center justify-between rounded-md bg-surface-alt/60 px-4 py-2">
                <span className="text-button font-700 text-bark-700">Language</span>
                <span className="text-button font-700 text-ink">EN</span>
              </div>

              <div className="mt-3 flex flex-col gap-3">
                <Button to="/signin?mode=signup" fullWidth>
                  Sign up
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
