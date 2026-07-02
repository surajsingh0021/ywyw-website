import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Section from "../components/ui/Section";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Icon from "../components/ui/Icon";
import IconTile from "../components/ui/IconTile";
import Img from "../components/ui/Img";
import Alert from "../components/ui/Alert";
import Modal from "../components/ui/Modal";
import Reveal from "../components/motion/Reveal";
import WebinarCard from "../components/common/WebinarCard";
import CheckoutModal from "../components/common/CheckoutModal";
import { getPath, getProduct } from "../data/products";
import { estateTopics } from "../data/content";
import { webinars } from "../data/webinars";
import NotFound from "./NotFound";

/*
  Learning Path — one path, three calm steps on a connected editorial timeline:
  ① learn (the explainers) → ② a relevant free webinar → ③ the matching package (direct buy).
  The webinar is encouraged, never required; the numbers are large Fraunces numerals, not boxes.
*/

function StepHeading({ n, eyebrow, title }) {
  return (
    <div className="flex items-start gap-6">
      <span aria-hidden="true" className="font-display text-[4.5rem] font-400 leading-none text-sand-300 md:text-[6rem]">
        {n}
      </span>
      <div className="flex flex-col gap-2 pt-2 md:pt-4">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="font-display text-h2 font-500 leading-tight md:text-h1">{title}</h2>
      </div>
    </div>
  );
}

export default function LearningPath() {
  const { pathId } = useParams();
  const [checkout, setCheckout] = useState(false);
  const [reserved, setReserved] = useState(null);

  const path = getPath(pathId);
  if (!path) return <NotFound />;

  const product = getProduct(path.productId);
  const topics = path.topicIds.map((id) => estateTopics.find((t) => t.id === id)).filter(Boolean);
  const related = webinars.filter((w) => w.topic === path.webinarTopic && w.status !== "completed").slice(0, 2);

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-line bg-paper-alt">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-accent/[0.06] blur-3xl" />
        <div className="container-ywyw relative py-16 md:py-24">
          <div className="grid items-center gap-12 md:grid-cols-[1.25fr_1fr] md:gap-16">
            <Reveal className="flex flex-col items-start gap-5">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-small text-bark-600">
                <Link to="/estate-planning" className="font-700 text-primary hover:text-primary-hover">
                  Estate planning
                </Link>
                <Icon name="chevronRight" size={14} />
                <span>{path.title}</span>
              </nav>
              <span className="eyebrow">A three-step path</span>
              <h1 className="font-display text-[2.5rem] font-500 leading-[1.06] tracking-[-0.015em] md:text-[3.5rem]">
                {path.title}
              </h1>
              <p className="measure text-lead text-bark-600">{path.blurb}</p>
              <div className="flex flex-wrap gap-3">
                <Badge tone="blue" icon="book">Learn free</Badge>
                <Badge tone="green" icon="play">Webinar optional</Badge>
                <Badge tone="clay" icon="tag">{product.name} · {product.priceDisplay}</Badge>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="relative">
              <Img {...path.img} alt={path.img.alt} className="aspect-[4/3] w-full" shadow="shadow-warm-xl" rounded="rounded-xl" />
              <div aria-hidden="true" className="absolute -bottom-3 -left-3 -z-10 h-24 w-24 rounded-xl bg-accent/15" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* The three steps on one connected line */}
      <Section>
        <div className="relative flex flex-col gap-24">
          {/* the connecting line */}
          <span aria-hidden="true" className="absolute bottom-12 left-8 top-12 hidden border-l-2 border-dashed border-sand-300 md:block" />

          {/* ---------- STEP 01 — LEARN ---------- */}
          <Reveal className="relative">
            <StepHeading n="01" eyebrow="Learn, calmly" title="Start with the words" />
            <div className="mt-10 grid gap-6 md:ml-24 md:grid-cols-2">
              {topics.map((t) => (
                <div key={t.id} className="flex h-full flex-col gap-4 rounded-lg border border-line/70 bg-surface p-6 shadow-warm md:p-8">
                  <div className="flex items-center gap-4">
                    <IconTile name={t.icon} tone="blue" size="md" />
                    <h3 className="font-display text-h3 font-500">{t.title}</h3>
                  </div>
                  <p className="text-body text-muted">{t.summary}</p>
                  <ul className="flex flex-col gap-3">
                    {t.points.map((p, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-0.5 shrink-0 text-secondary">
                          <Icon name="checkCircle" size={20} />
                        </span>
                        <span className="text-body text-bark-700">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>

          {/* ---------- STEP 02 — WEBINAR ---------- */}
          <Reveal className="relative">
            <StepHeading n="02" eyebrow="Hear it live — free" title="A webinar on exactly this" />
            <div className="mt-10 md:ml-24">
              {related.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2">
                  {related.map((w) => (
                    <WebinarCard key={w.id} webinar={w} onReserve={setReserved} />
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-line bg-surface p-8 text-center shadow-warm">
                  <p className="text-body text-bark-600">
                    The next session on this topic is being scheduled. Browse everything that's coming up meanwhile.
                  </p>
                  <div className="mt-4">
                    <Button to="/webinars" variant="outline" icon="arrowRight">
                      See all webinars
                    </Button>
                  </div>
                </div>
              )}
              <p className="mt-6 flex items-center gap-2 text-small text-bark-600">
                <Icon name="info" size={16} className="text-info" />
                Webinars make the choice easier — but they're never required. You can go straight to step 3.
              </p>
            </div>
          </Reveal>

          {/* ---------- STEP 03 — THE PACKAGE ---------- */}
          <Reveal className="relative">
            <StepHeading n="03" eyebrow="If it fits, it's here" title="The matching package" />
            <div className="mt-10 md:ml-24">
              <div className="grid gap-8 overflow-hidden rounded-xl border border-accent/30 bg-surface shadow-warm-lg md:grid-cols-[0.9fr_1.1fr]">
                <div className="relative hidden md:block">
                  <Img {...product.img} alt={product.img.alt} className="absolute inset-0 h-full w-full" rounded="rounded-none" shadow="" />
                </div>
                <div className="flex flex-col gap-4 p-8 md:p-12">
                  <div className="flex items-center gap-4">
                    <IconTile name={product.icon} tone="clay" size="md" />
                    <h3 className="font-display text-h2 font-500">{product.name}</h3>
                  </div>
                  <p className="text-body text-bark-600">{product.summary}</p>
                  <p className="flex flex-col border-y border-line py-4">
                    <span className="font-display text-h1 font-500 leading-none text-ink">{product.priceDisplay}</span>
                    <span className="mt-2 text-small text-bark-600">one-time · guided completion session included</span>
                  </p>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button size="lg" icon="creditCard" onClick={() => setCheckout(true)}>
                      Buy this package
                    </Button>
                    <Button to={`/products/${product.id}`} variant="outline" size="lg">
                      See full details
                    </Button>
                  </div>
                  <p className="flex items-center gap-2 text-small text-bark-600">
                    <Icon name="shield" size={16} className="text-secondary" />
                    Self-selected, always. We explain; you choose.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

      </Section>

      {/* Reserve confirmation (mock) */}
      <Modal open={!!reserved} onClose={() => setReserved(null)} title="Your seat is reserved">
        {reserved && (
          <div className="flex flex-col gap-4">
            <Alert tone="success" title="You're all set — no payment needed">
              We've saved you a free seat. A calm reminder will arrive before it starts. (This is a prototype —
              no email is actually sent.)
            </Alert>
            <div className="rounded-md border border-line bg-surface-alt/60 p-4">
              <p className="font-display text-h4 font-600">{reserved.title}</p>
              <p className="mt-2 flex items-center gap-2 text-small text-bark-700">
                <Icon name="calendar" size={16} className="text-primary" /> {reserved.date} · {reserved.time}
              </p>
            </div>
            <Button onClick={() => setReserved(null)} fullWidth>
              Done
            </Button>
          </div>
        )}
      </Modal>

      <CheckoutModal product={product} open={checkout} onClose={() => setCheckout(false)} />
    </>
  );
}
