import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { brandTransition } from "../../motion/tokens";
import Img from "../ui/Img";
import Icon from "../ui/Icon";
import IconTile from "../ui/IconTile";

/*
  PriceCard — one package, presented educationally. Warm photo, Fraunces name,
  a clearly stated price (no strike-throughs, no "deal" theatre), and a quiet View CTA.
  Never says a package is right for someone — choosing stays with the family.
*/
export default function PriceCard({ product, featured = false }) {
  const reduce = useReducedMotion();
  const p = product;

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -4 }}
      transition={brandTransition}
      className={[
        "group flex h-full flex-col overflow-hidden rounded-lg border bg-surface shadow-warm",
        "transition duration-brand ease-brand hover:shadow-[var(--shadow-hover)]",
        featured ? "border-accent/40" : "border-line/70",
      ].join(" ")}
    >
      <div className="relative">
        <Img {...p.img} alt={p.img.alt} caption={p.name} className="aspect-[16/10] w-full" rounded="rounded-none" shadow="" />
        <span className="absolute left-4 top-4">
          <IconTile name={p.icon} tone="clay" size="md" />
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-h3 font-500 leading-tight">{p.name}</h3>
        <p className="text-body text-bark-600">{p.summary}</p>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-4">
          <p className="flex flex-col">
            <span className="font-display text-h2 font-500 leading-none text-ink">{p.priceDisplay}</span>
            <span className="mt-1 text-small text-bark-600">one-time, all guidance included</span>
          </p>
          <Link
            to={`/products/${p.id}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-4 py-2 text-button font-700 text-primary transition-colors duration-brand ease-brand hover:text-primary-hover"
            aria-label={`View the ${p.name} package`}
          >
            View
            <Icon name="arrowRight" size={18} className="transition-transform duration-brand ease-brand group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
