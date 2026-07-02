import Reveal from "../motion/Reveal";
import Button from "../ui/Button";
import Img from "../ui/Img";

/*
  CtaBand — the webinar lead-magnet band, reused across pages. Calm, confident, no urgency.
  Layered warm depth + a real photographic moment. Primary CTA always routes to a webinar / 1-on-1.
*/
export default function CtaBand({
  eyebrow = "Start with learning",
  title = "Reserve a free webinar seat",
  body = "Hear estate planning explained in clear, everyday words. Learn first, then decide — there's no pressure and no deadline.",
  primary = { to: "/webinars", label: "Reserve a free seat" },
  secondary = { to: "/myconsultation", label: "Talk to a real person" },
  image, // { src, scene, alt }
}) {
  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="container-ywyw">
        <Reveal>
          <div className="relative overflow-hidden rounded-xl border border-primary/15 bg-surface shadow-warm-xl">
            {/* warm top wash for depth (token-based so it holds in both themes) */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_0%_0%,rgb(var(--c-primary)/.08)_0%,rgb(var(--c-primary)/0)_55%),radial-gradient(100%_80%_at_100%_100%,rgb(var(--c-accent)/.10)_0%,rgb(var(--c-accent)/0)_50%)]" />
            <div className={["relative grid items-center", image ? "lg:grid-cols-[1.2fr_0.8fr]" : ""].join(" ")}>
              <div className="flex flex-col items-start gap-6 p-8 md:p-16">
                <span className="eyebrow">{eyebrow}</span>
                <h2 className="font-display text-h1 font-500 leading-[1.08] md:text-[2.75rem]">{title}</h2>
                <p className="measure text-lead text-bark-600">{body}</p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button to={primary.to} size="lg" icon="arrowRight">
                    {primary.label}
                  </Button>
                  {secondary && (
                    <Button to={secondary.to} variant="outline" size="lg">
                      {secondary.label}
                    </Button>
                  )}
                </div>
              </div>
              {image && (
                <div className="relative hidden h-full min-h-[20rem] lg:block">
                  <Img {...image} caption="warm family moment" className="absolute inset-0 h-full w-full" rounded="rounded-none" shadow="" />
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
