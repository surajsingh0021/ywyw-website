import PageHeader from "../components/common/PageHeader";
import Section, { SectionHead } from "../components/ui/Section";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import IconTile from "../components/ui/IconTile";
import Img from "../components/ui/Img";
import Alert from "../components/ui/Alert";
import Reveal from "../components/motion/Reveal";
import { Stagger, StaggerItem } from "../components/motion/Stagger";
import PriceCard from "../components/common/PriceCard";
import CtaBand from "../components/common/CtaBand";
import { products } from "../data/products";
import { IMG } from "../data/images";

/*
  Browse Products — step 03, "Buy". Six packages, each clearly priced, described
  educationally. Buying is direct and self-selected; a webinar or 1-on-1 stays open
  beside every price. No urgency, no deals theatre, no "right for you".
*/
const buyingSteps = [
  {
    icon: "compass",
    title: "Pick what fits",
    body: "Read the packages in everyday words. Take your time — prices don't change while you think.",
  },
  {
    icon: "creditCard",
    title: "Check out clearly",
    body: "One transparent price per package. No surprise fees, no add-ons sneaking in at the end.",
  },
  {
    icon: "users",
    title: "Finish with a person",
    body: "Every package includes a guided session — a real person walks you through every screen.",
  },
];

export default function Products() {
  return (
    <>
      <PageHeader
        eyebrow="Browse products"
        title="Clear packages, clearly priced"
        mark="clearly priced"
        intro="Six ways families put their wishes in writing — each explained simply, each with a real person guiding the finish. Learn first if you like, or buy directly. Both paths are always open."
        aside={
          <div className="relative">
            <Img {...IMG.homeWarm} caption="a warm family home" className="aspect-[4/3] w-full" shadow="shadow-warm-xl" rounded="rounded-xl" />
            <div aria-hidden="true" className="absolute -bottom-3 -right-3 -z-10 h-24 w-24 rounded-xl bg-accent/15" />
          </div>
        }
      >
        <Badge tone="blue" icon="tag">One-time prices</Badge>
        <Badge tone="green" icon="users">Guided session included</Badge>
        <Badge tone="clay" icon="book">No webinar required</Badge>
      </PageHeader>

      {/* The 6 packages */}
      <Section>
        <SectionHead
          eyebrow="The packages"
          title="Every option, side by side"
          intro="Descriptions are educational — we explain what each package contains, and the choice stays entirely yours."
        />
        <Stagger className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <StaggerItem key={p.id} className="h-full">
              <PriceCard product={p} />
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-12">
          <Alert tone="info" title="A note on choosing">
            We never recommend a specific package to a specific person — that wouldn't be right for an
            educational service. If you'd like help understanding the options, a free webinar or a free
            intro chat is the calm way to get clear.
          </Alert>
        </Reveal>
      </Section>

      {/* How buying works */}
      <Section tone="alt">
        <SectionHead
          eyebrow="How buying works"
          title="Three quiet steps, start to done"
          intro="The same calm pace as everything else here."
        />
        <Stagger className="mt-16 grid gap-6 md:grid-cols-3">
          {buyingSteps.map((s, i) => (
            <StaggerItem key={s.title}>
              <div className="flex h-full flex-col gap-4 rounded-lg border border-line/70 bg-surface p-6 shadow-warm md:p-8">
                <div className="flex items-center justify-between">
                  <IconTile name={s.icon} tone={i === 1 ? "clay" : "blue"} size="lg" />
                  <span className="font-display text-h1 font-400 leading-none text-sand-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display text-h3 font-500">{s.title}</h3>
                <p className="text-body text-bark-600">{s.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Not sure yet? Two calm alternatives — never pressure. */}
      <Section pad="tight">
        <Reveal>
          <div className="flex flex-col items-start gap-6 rounded-xl border border-line bg-surface p-8 shadow-warm-lg md:flex-row md:items-center md:justify-between md:p-12">
            <div className="flex flex-col gap-2">
              <h2 className="font-display text-h2 font-500">Not sure which fits? That's normal.</h2>
              <p className="measure text-body text-bark-600">
                Most families get clear after one webinar — or one free intro chat. There's no deadline here.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button to="/webinars" icon="arrowRight">
                Reserve a free seat
              </Button>
              <Button to="/myconsultation" variant="outline">
                Book a free intro chat
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>

      <CtaBand
        eyebrow="Learn first, if you like"
        title="A free webinar makes the choice easier"
        body="Hear the options explained out loud, ask questions, then decide at your own pace. Encouraged, never required."
        image={IMG.learning}
      />
    </>
  );
}
