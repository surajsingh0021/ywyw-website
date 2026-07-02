import PageHeader from "../components/common/PageHeader";
import Section, { SectionHead } from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import IconTile from "../components/ui/IconTile";
import Img from "../components/ui/Img";
import Reveal from "../components/motion/Reveal";
import { Stagger, StaggerItem } from "../components/motion/Stagger";
import CtaBand from "../components/common/CtaBand";
import { values, team } from "../data/content";
import { IMG } from "../data/images";

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About YWYW"
        title="The calm friend who already did the homework"
        mark="already did the homework"
        intro="We started YWYW because estate planning felt scarier and more expensive than it needed to be. So we made a warmer way in — one that teaches first, and never talks down to you."
        aside={
          <div className="relative">
            <Img {...IMG.grandparents} caption="a family we're here for" className="aspect-[4/3] w-full" shadow="shadow-warm-xl" rounded="rounded-xl" />
            <div aria-hidden="true" className="absolute -bottom-3 -left-3 -z-10 h-24 w-24 rounded-xl bg-accent/15" />
          </div>
        }
      />

      {/* Mission */}
      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
          <Reveal className="flex flex-col gap-5">
            <span className="eyebrow">Our mission</span>
            <h2 className="font-display text-h1 font-500 leading-[1.08] md:text-[2.75rem]">
              Help every family plan, without the <mark className="clay-mark">fear, the jargon, or the four-figure bill</mark>.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col gap-4 text-lead text-bark-600">
            <p className="measure">
              For a lot of families, "estate planning" sounds like something for the wealthy, or something
              you'd need a lawyer and a whole afternoon to even begin. We don't think it should feel that way.
            </p>
            <p className="measure">
              YWYW is the warm middle ground: real education up front, a clear path when you're ready, and a
              real person beside you to walk through it. We're not a DIY form, and we're not a law firm — we're
              the guide in between.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* The story — calm editorial pull over a warm photo */}
      <Section tone="ink">
        <div className="grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <Reveal className="flex flex-col gap-6">
            <span className="eyebrow">Our story</span>
            <p className="font-display text-h2 font-400 leading-snug text-cream-50 md:text-h1">
              "Everyone deserves to understand their own plan — in the language that feels like home."
            </p>
            <p className="measure text-lead text-cream-100/80">
              That belief shapes everything: the plain words, the unhurried pace, the comfortable type, and the
              promise that you'll always know what's happening and why. Learn first. Decide later. No pressure.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <Img {...IMG.togetherAtHome} caption="family moment" className="aspect-square w-full" shadow="shadow-warm-xl" rounded="rounded-xl" scrim />
          </Reveal>
        </div>
      </Section>

      {/* Finlitcy partnership */}
      <Section>
        <Reveal>
          <Card className="grid items-center gap-8 shadow-warm-lg md:grid-cols-[1fr_1.4fr] md:gap-12">
            <div className="flex flex-col gap-3">
              <Badge tone="green" icon="users">Education partner</Badge>
              <h2 className="font-display text-h2 font-500">Powered by Finlitcy</h2>
            </div>
            <div className="flex flex-col gap-4">
              <p className="measure text-lead text-bark-600">
                Our free webinars are created with <strong className="text-ink">Finlitcy</strong>, our
                financial-education partner of 15 years. They've spent a decade and a half making money topics
                make sense — exactly the spirit we bring to estate planning.
              </p>
              <div>
                <Button href="https://finlitcy.net" variant="outline" icon="arrowRight">
                  Visit finlitcy.net
                </Button>
              </div>
            </div>
          </Card>
        </Reveal>
      </Section>

      {/* Values */}
      <Section tone="alt">
        <SectionHead eyebrow="What we value" title="Four things we won't compromise on" />
        <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <StaggerItem key={v.title}>
              <Card interactive className="flex h-full flex-col gap-4 shadow-warm">
                <IconTile name={v.icon} tone={i % 2 === 0 ? "clay" : "green"} size="lg" />
                <h3 className="font-display text-h3 font-500">{v.title}</h3>
                <p className="text-body text-bark-600">{v.body}</p>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Team (real warm portraits) */}
      <Section>
        <SectionHead
          eyebrow="The people"
          title="Real humans, here to guide — not to sell"
          intro="Our full team bios are on the way. Here are the kinds of folks you'll meet."
        />
        <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <StaggerItem key={i}>
              <Card interactive className="flex h-full flex-col gap-4 p-0 shadow-warm">
                <Img
                  src={IMG.team[i]?.src}
                  scene={m.scene}
                  alt={`Portrait of a YWYW ${m.role.toLowerCase()}`}
                  caption="team photo"
                  className="aspect-[4/5] w-full"
                  rounded="rounded-t-lg"
                  shadow=""
                />
                <div className="flex flex-col gap-1 p-6 pt-0">
                  <p className="font-display text-h4 font-600">{m.name}</p>
                  <p className="text-body text-bark-600">{m.role}</p>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-6">
          <p className="text-small text-bark-600">Names shown are placeholders; portraits are illustrative.</p>
        </Reveal>
      </Section>

      <CtaBand
        eyebrow="Come say hello"
        title="The best way to know us is to learn with us"
        body="Join a free webinar and see how we explain things. If it feels right, the next step is always yours to choose."
        image={IMG.homeWarm}
      />
    </>
  );
}
