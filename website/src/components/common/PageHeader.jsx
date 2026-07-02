import Reveal from "../motion/Reveal";

/*
  PageHeader — calm, editorial inner-page header. Paper-textured cream, confident Fraunces display,
  clay eyebrow, generous space. Optional warm-image aside. Never a centered hero-plus-3-cards.
*/
export default function PageHeader({ eyebrow, title, intro, children, aside, mark }) {
  // Optionally wrap a key phrase in a clay highlight by passing `mark` (the substring).
  const renderTitle = () => {
    if (mark && typeof title === "string" && title.includes(mark)) {
      const [before, after] = title.split(mark);
      return (
        <>
          {before}
          <mark className="clay-mark">{mark}</mark>
          {after}
        </>
      );
    }
    return title;
  };

  return (
    <section className="relative overflow-hidden border-b border-line bg-paper-alt">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-accent/[0.06] blur-3xl" />
      <div className="container-ywyw relative py-16 md:py-24">
        <div className={aside ? "grid items-center gap-12 md:grid-cols-[1.25fr_1fr] md:gap-16" : ""}>
          <Reveal className="flex flex-col gap-5">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h1 className="font-display text-[2.5rem] font-500 leading-[1.06] tracking-[-0.015em] md:text-[3.5rem]">
              {renderTitle()}
            </h1>
            {intro && <p className="measure text-lead text-bark-600">{intro}</p>}
            {children && <div className="mt-2 flex flex-wrap gap-3">{children}</div>}
          </Reveal>
          {aside && <Reveal delay={0.08}>{aside}</Reveal>}
        </div>
      </div>
    </section>
  );
}
