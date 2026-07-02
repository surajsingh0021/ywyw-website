/*
  Section — vertical rhythm wrapper. Generous breathing room (56–72px mobile / 96–128px desktop).
  `tone` bands a section with surface-alt without a hard line. `bleed` allows full-width backgrounds.
*/
const tones = {
  bg: "bg-paper",
  alt: "bg-paper-alt",
  surface: "bg-surface",
  // Warm, layered dark band (not a flat brown slab) — soft top warmth + depth.
  // Uses accent/secondary variables so the wash stays warm in both themes.
  ink: "bg-bark-800 text-cream-50 bg-[radial-gradient(120%_90%_at_15%_0%,rgb(var(--c-accent)/.16)_0%,rgb(var(--c-accent)/0)_45%),radial-gradient(100%_80%_at_100%_100%,rgb(var(--c-secondary)/.12)_0%,rgb(var(--c-secondary)/0)_50%)]",
};

const pads = {
  default: "py-16 md:py-24", // 64 / 96
  loose: "py-24 md:py-32", // 96 / 128
  tight: "py-12 md:py-16",
};

export default function Section({
  children,
  tone = "bg",
  pad = "default",
  className = "",
  containerClassName = "",
  id,
  ...rest
}) {
  return (
    <section id={id} className={[tones[tone], pads[pad], className].join(" ")} {...rest}>
      <div className={["container-ywyw", containerClassName].join(" ")}>{children}</div>
    </section>
  );
}

/* Small reusable section eyebrow + heading + intro block. */
export function SectionHead({ eyebrow, title, intro, align = "left", className = "" }) {
  const alignCls = align === "center" ? "text-center mx-auto items-center" : "text-left";
  return (
    <div className={["flex flex-col gap-3 max-w-readable", alignCls, className].join(" ")}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      {title && <h2 className="text-h2 md:text-h1 font-500">{title}</h2>}
      {intro && <p className="text-lead text-muted measure">{intro}</p>}
    </div>
  );
}
