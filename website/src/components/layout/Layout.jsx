import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { DUR, EASE } from "../../motion/tokens";
import Nav from "./Nav";
import Footer from "./Footer";
import CookieConsent from "./CookieConsent";

/* Scroll to top on route change (calm, instant — no scroll animation circus). */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

export default function Layout({ children }) {
  const reduce = useReducedMotion();
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <ScrollToTop />
      <Nav />
      {/* Quiet route fade — no slide/zoom/flip. */}
      <motion.main
        id="main"
        key={pathname}
        className="flex-1"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DUR, ease: EASE }}
      >
        {children}
      </motion.main>
      <Footer />
      <CookieConsent />
    </div>
  );
}
