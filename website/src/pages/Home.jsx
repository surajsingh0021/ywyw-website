import { Link } from "react-router-dom";
import Section, { SectionHead } from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Icon from "../components/ui/Icon";
import IconTile from "../components/ui/IconTile";
import Img from "../components/ui/Img";
import Accordion from "../components/ui/Accordion";
import Reveal from "../components/motion/Reveal";
import { Stagger, StaggerItem } from "../components/motion/Stagger";
import CtaBand from "../components/common/CtaBand";
import { steps, planTypes, segments, differentiators, faqs } from "../data/content";
import { IMG } from "../data/images";

const planImg = { will: IMG.willWriting, trust: IMG.trustFamily, estate: IMG.estateHome };

export default function Home() {
  return (
    <>
      {/* ---------- HERO — full-bleed photograph, text on a solid warm panel ---------- */}
      <section className="relative min-h-[600px] overflow-hidden md:min-h-[680px]">
        {/* Edge-to-edge photograph */}
        <Img
          {...IMG.heroFamily}
          caption="real-family photo"
          className="absolute inset-0 h-full w-full"
          rounded="rounded-none"
          shadow=""
          eager
        />
        {/* Gentle warm scrim for depth behind the panel — never a cold black overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-overlay/55 via-overlay/25 to-transparent"
        />

        <div className="container-ywyw relative flex py-16 md:py-24">
          {/* Text panel: soft cream in light, warm dark surface in dusk — text always readable */}
          <Reveal className="w-full max-w-[40rem] rounded-lg border border-line/60 bg-bg p-8 shadow-warm-xl dark:bg-surface md:p-12">
            <div className="flex flex-col items-start gap-6">
              <span className="eyebrow">Estate planning, explained clearly</span>
              <h1 className="font-display text-[2.5rem] font-500 leading-[1.06] tracking-[-0.015em] sm:text-[3rem] lg:text-[3.5rem]">
                Plan your family's future in about{" "}
                <mark className="clay-mark">45 minutes</mark> — with a real person beside you.
              </h1>
              <p className="measure text-lead text-bark-600">
                Learn first, then decide. We explain wills, trusts, and estate plans the way a calm friend
                would — no jargon, no four-figure bill, and absolutely no pressure.
              </p>
              {/* Two clear paths: learn free, or go straight to the packages. Neither is gated. */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button to="/webinars" size="lg" icon="arrowRight">
                  Reserve a free webinar seat
                </Button>
                <Button to="/products" variant="outline" size="lg" iconLeft="tag">
                  Browse packages &amp; pricing
                </Button>
              </div>

              {/* Real-educators cluster (no invented numbers) */}
              <div className="mt-2 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {IMG.team.slice(0, 3).map((m, i) => (
                    <img
                      key={i}
                      src={m.src}
                      alt=""
                      className="h-11 w-11 rounded-full border-2 border-bg object-cover shadow-soft dark:border-surface"
                      loading="lazy"
                    />
                  ))}
                </div>
                <p className="text-small text-bark-600">
                  <span className="font-700 text-ink">Hosted by real educators</span>
                  <br />
                  on every free webinar.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Floating trust chip — solid surface, readable over the photo */}
          <Reveal
            delay={0.15}
            className="absolute bottom-6 right-6 hidden max-w-[16rem] lg:block xl:right-24"
          >
            <div className="flex items-center gap-3 rounded-lg border border-line bg-surface p-4 shadow-warm-lg">
              <IconTile name="checkCircle" tone="green" size="md" />
              <div>
                <p className="text-small font-800 text-ink">Learn first. Decide later.</p>
                <p className="text-small text-bark-600">No commitment to join.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- A GENTLE WHY ---------- */}
      <Section tone="alt">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_1.05fr] md:gap-16">
          <Reveal className="relative">
            <Img {...IMG.parentChild} caption="parent and child at home" className="aspect-[5/4] w-full" shadow="shadow-warm-lg" rounded="rounded-xl" />
            <div aria-hidden="true" className="absolute -left-3 -top-3 -z-10 h-24 w-24 rounded-xl bg-secondary/15" />
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col gap-5">
            <span className="eyebrow">Why it matters</span>
            <h2 className="font-display text-h1 font-500 leading-[1.08] md:text-[2.75rem]">
              A plan is really just a <mark className="clay-mark">letter to the people you love</mark>.
            </h2>
            <p className="measure text-lead text-bark-600">
              It says who you'd want to care for your children, and how you'd like things handled — so the
              people you love aren't left guessing. That's it. No doom, no fear — just a little clarity that
              lets everyone breathe easier.
            </p>
            <div className="mt-1">
              <Button to="/estate-planning" variant="ghost" icon="arrowRight">
                Learn the basics, calmly
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---------- HOW IT WORKS — editorial timeline ---------- */}
      <Section>
        <SectionHead
          eyebrow="How it works"
          title="Four calm steps, at your pace"
          intro="No maze, no homework. Here's the whole journey, start to finish."
        />
        <div className="relative mt-16">
          {/* desktop connecting line */}
          <span aria-hidden="true" className="absolute left-[11%] right-[11%] top-11 hidden border-t-2 border-dashed border-sand-300 md:block" />
          <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((s, i) => (
              <li key={s.id} className="relative flex items-center gap-5 md:flex-col md:items-start md:text-left">
                {/* mobile vertical connector */}
                {i < steps.length - 1 && (
                  <span aria-hidden="true" className="absolute left-11 top-[5.5rem] h-10 -translate-x-1/2 border-l-2 border-dashed border-sand-300 md:hidden" />
                )}
                <span className="relative z-10 flex h-[5.5rem] w-[5.5rem] shrink-0 items-center justify-center rounded-full border border-line bg-surface shadow-warm">
                  <span className="font-display text-h1 font-500 leading-none text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <div className="md:mt-6">
                  <div className="mb-2 flex items-center gap-2">
                    <Icon name={s.icon} size={20} strokeWidth={1.9} className="text-accent" />
                    <h3 className="font-display text-h3 font-500">{s.title}</h3>
                  </div>
                  <p className="text-body text-bark-600 md:max-w-[15rem]">{s.body}</p>
                  <Link
                    to={s.to}
                    className="group mt-3 inline-flex min-h-11 items-center gap-1.5 text-button font-700 text-primary transition-colors duration-brand ease-brand hover:text-primary-hover"
                  >
                    {s.linkLabel}
                    <Icon name="arrowRight" size={16} className="transition-transform duration-brand ease-brand group-hover:translate-x-1" />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* ---------- WHAT YOU CAN PLAN — alternating editorial rows ---------- */}
      <Section tone="alt">
        <SectionHead
          eyebrow="What you can plan"
          title="Wills, trusts, and full estate plans — explained, not prescribed"
          intro="We'll teach you what each one is. Which one fits your family is always your call."
        />
        <div className="mt-16 flex flex-col gap-16 md:gap-24">
          {planTypes.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={p.id}>
                <div className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
                  <div className={["relative", flip ? "md:order-2" : ""].join(" ")}>
                    <Img {...planImg[p.id]} caption={`${p.title} — supporting image`} className="aspect-[16/11] w-full" shadow="shadow-warm-lg" rounded="rounded-xl" />
                  </div>
                  <div className={["flex flex-col items-start gap-4", flip ? "md:order-1" : ""].join(" ")}>
                    <IconTile name={p.icon} tone={i === 1 ? "clay" : "blue"} size="lg" />
                    <span className="font-display text-h3 font-400 text-sand-300">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="font-display text-h2 font-500 leading-tight">{p.title}</h3>
                    <p className="measure text-lead text-bark-600">{p.body}</p>
                    <Link to="/estate-planning" className="group inline-flex items-center gap-2 pt-1 text-button font-700 text-primary hover:text-primary-hover">
                      Learn more
                      <Icon name="arrowRight" size={18} className="transition-transform duration-brand ease-brand group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* ---------- FULL-BLEED GOLDEN-HOUR MOMENT ---------- */}
      <section className="relative h-[60vh] min-h-[440px] w-full overflow-hidden">
        <Img {...IMG.goldenField} caption="golden-hour moment" className="absolute inset-0 h-full w-full" rounded="rounded-none" shadow="" scrim tint={false} />
        <div className="relative z-10 flex h-full items-end">
          <div className="container-ywyw pb-16 md:pb-24">
            <Reveal className="flex max-w-readable flex-col items-start gap-5">
              <span className="eyebrow eyebrow--plain text-accent">A quiet kind of peace of mind</span>
              <p className="font-display text-h1 font-500 leading-[1.1] text-cream-50 md:text-[3rem]">
                The best time to understand your plan is{" "}
                <span className="text-accent">long before anyone needs it</span>.
              </p>
              <Button to="/webinars" size="lg" icon="arrowRight">
                Start with a free webinar
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- WHO IT'S FOR ---------- */}
      <Section>
        <SectionHead
          eyebrow="Who it's for"
          title="Wherever you are, there's a calm place to begin"
          intro="Families come to YWYW at all kinds of moments. Here are a few."
        />
        <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {segments.map((s) => (
            <StaggerItem key={s.id}>
              <Card interactive className="flex h-full flex-col gap-4 shadow-warm">
                <IconTile name={s.icon} tone="clay" size="lg" />
                <h3 className="font-display text-h4 font-600">{s.title}</h3>
                <p className="text-small font-700 text-bark-700">{s.trigger}</p>
                <p className="text-small text-bark-600">{s.concern}</p>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* ---------- WHY YWYW (warmed dark) ---------- */}
      <Section tone="ink">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal className="flex flex-col gap-5">
            <span className="eyebrow">Why YWYW</span>
            <h2 className="font-display text-h1 font-500 leading-[1.08] text-cream-50 md:text-[2.75rem]">
              The warm middle ground between a cold form and an{" "}
              <span className="text-accent">intimidating law office</span>.
            </h2>
            <p className="measure text-lead text-cream-100/80">
              Not a DIY form generator. Not a law firm. Real education up front, a clear path, and a real
              person on the call.
            </p>
            <div className="mt-1">
              <Img {...IMG.conversation} caption="a warm conversation" className="aspect-[16/10] w-full" shadow="shadow-warm-xl" rounded="rounded-xl" scrim />
            </div>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {differentiators.map((d) => (
              <StaggerItem key={d.title}>
                <div className="flex h-full flex-col gap-4 rounded-lg border border-cream-100/15 bg-cream-50/[0.07] p-6 shadow-warm-lg ring-1 ring-inset ring-cream-50/5">
                  <IconTile name={d.icon} tone="cream" size="md" />
                  <h3 className="font-display text-h4 font-600 text-cream-50">{d.title}</h3>
                  <p className="text-body text-cream-100/80">{d.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* ---------- REASSURANCE ---------- */}
      <Section tone="alt" pad="tight">
        <Reveal>
          <Card className="flex flex-col items-start gap-6 shadow-warm md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <IconTile name="shield" tone="green" size="lg" />
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-h3 font-500">Built to be trusted, and easy to read</h3>
                <p className="measure text-body text-bark-600">
                  Large, comfortable text. Clear focus for keyboard users. Plain words and a calm pace —
                  designed for real families reading on real phones.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="success" icon="check">AA contrast</Badge>
              <Badge tone="blue" icon="user">45+ friendly</Badge>
              <Badge tone="green" icon="heart">No pressure</Badge>
            </div>
          </Card>
        </Reveal>
      </Section>

      {/* ---------- WEBINAR CTA BAND ---------- */}
      <CtaBand image={IMG.togetherAtHome} />

      {/* ---------- FAQ ---------- */}
      <Section>
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <Reveal className="flex flex-col gap-5">
            <span className="eyebrow">Good questions</span>
            <h2 className="font-display text-h1 font-500 leading-[1.08] md:text-[2.75rem]">The things families ask first</h2>
            <p className="measure text-body text-bark-600">
              Still wondering about something? A free webinar is the easiest way to get a clear answer.
            </p>
            <div className="mt-1">
              <Button to="/contact" variant="outline" icon="arrowRight">
                Ask us anything
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
