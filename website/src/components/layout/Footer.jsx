import { Link } from "react-router-dom";
import Logo from "../ui/Logo";
import Icon from "../ui/Icon";

/*
  Footer — calm dark band (the one place the white logo is allowed). Carries the compliance line,
  navigation, and the Finlitcy education-partner mention. No urgency, no newsletter pressure.
*/
const cols = [
  {
    title: "Learn",
    links: [
      { to: "/webinars", label: "Free webinars" },
      { to: "/estate-planning", label: "Estate planning basics" },
      { to: "/products", label: "Browse products" },
      { to: "/get-started", label: "Where to start" },
    ],
  },
  {
    title: "Talk to a person",
    links: [
      { to: "/myconsultation", label: "1-on-1 consultations" },
      { to: "/contact", label: "Contact us" },
      { to: "/signin", label: "Sign in" },
    ],
  },
  {
    title: "About YWYW",
    links: [
      { to: "/about", label: "Our story" },
      { to: "/about", label: "The Finlitcy partnership" },
      { to: "/estate-planning", label: "How it works" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-bark-800 text-cream-100">
      <div className="container-ywyw py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Logo variant="white" />
            <p className="measure text-body text-cream-100/75">
              Estate planning explained in clear, everyday words — so your family can learn first, then decide.
              Learn in a free webinar, or talk it through with a real person.
            </p>
            <p className="text-small text-cream-100/60">
              In partnership with{" "}
              <a href="https://finlitcy.net" className="font-700 text-cream-50 underline decoration-accent/60 underline-offset-4 hover:decoration-accent">
                Finlitcy
              </a>
              , our 15-year financial-education partner.
            </p>
          </div>

          {cols.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
              <h3 className="font-sans text-small font-800 uppercase tracking-[0.14em] text-cream-100/55">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l, i) => (
                  <li key={i}>
                    <Link
                      to={l.to}
                      className="inline-flex min-h-11 items-center text-body text-cream-100/80 transition-colors hover:text-cream-50"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Compliance line — required on every page (Master Context §8). */}
        <div className="mt-16 rounded-lg border border-cream-100/15 bg-cream-50/5 p-5">
          <p className="flex items-start gap-3 text-small text-cream-100/75">
            <span className="mt-0.5 shrink-0 text-secondary">
              <Icon name="shield" size={18} />
            </span>
            <span className="measure">
              <strong className="font-700 text-cream-50">YWYW educates; it never advises.</strong> We are an
              educational service, not a law firm. We don't give legal, tax, or investment advice, and we never
              recommend a specific product to an individual. Every next step is a free webinar or a 1-on-1
              session.
            </span>
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-cream-100/15 pt-8 text-small text-cream-100/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} YWYW — Your Will, Your Way. Educational service, not a law firm.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/contact" className="hover:text-cream-50">Privacy</Link>
            <Link to="/contact" className="hover:text-cream-50">Terms</Link>
            <Link to="/contact" className="hover:text-cream-50">Accessibility</Link>
            <a href="mailto:hello@ywyw.us" className="inline-flex items-center gap-1.5 hover:text-cream-50">
              <Icon name="mail" size={15} /> hello@ywyw.us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
