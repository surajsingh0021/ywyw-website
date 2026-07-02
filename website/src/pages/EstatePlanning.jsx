import { useState } from "react";
import PageHeader from "../components/common/PageHeader";
import Section, { SectionHead } from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Icon from "../components/ui/Icon";
import IconTile from "../components/ui/IconTile";
import Img from "../components/ui/Img";
import Tabs from "../components/ui/Tabs";
import Alert from "../components/ui/Alert";
import Reveal from "../components/motion/Reveal";
import { Stagger, StaggerItem } from "../components/motion/Stagger";
import CtaBand from "../components/common/CtaBand";
import { estateTopics, steps } from "../data/content";
import { IMG } from "../data/images";

export default function EstatePlanning() {
  const [active, setActive] = useState(estateTopics[0].id);
  const topic = estateTopics.find((t) => t.id === active);

  return (
    <>
      <PageHeader
        eyebrow="Estate planning, explained"
        title="The plain-English guide to wills, trusts, and more"
        mark="plain-English"
        intro="No legalese, no pressure — just clear explainers so you understand the words and the choices. Everything here is educational; nothing here is advice."
        aside={
          <div className="relative">
            <Img {...IMG.estateHome} caption="a warm family home" className="aspect-[4/3] w-full" shadow="shadow-warm-xl" rounded="rounded-xl" />
            <div aria-hidden="true" className="absolute -bottom-3 -right-3 -z-10 h-24 w-24 rounded-xl bg-secondary/15" />
          </div>
        }
      >
        <Badge tone="blue" icon="book">Free to read</Badge>
        <Badge tone="green" icon="shield">Educational only</Badge>
      </PageHeader>

      {/* Quick orientation: the journey, restated briefly */}
      <Section tone="alt" pad="tight">
        <Reveal>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.id} className="flex items-start gap-4">
                <IconTile name={s.icon} tone="blue" size="md" />
                <div>
                  <p className="text-small font-800 uppercase tracking-wide text-bark-600">Step {i + 1}</p>
                  <p className="font-display text-h4 font-600">{s.title}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      {/* Topic explorer */}
      <Section>
        <SectionHead
          eyebrow="The basics"
          title="Pick a topic and start anywhere"
          intro="Each one is a calm, short explainer. Read what's useful and skip the rest."
        />

        <div className="mt-10">
          <Tabs
            ariaLabel="Estate planning topics"
            tabs={estateTopics.map((t) => ({ id: t.id, label: t.title.split(",")[0].split(" ").slice(0, 2).join(" ") }))}
            value={active}
            onChange={setActive}
          />
        </div>

        <Reveal key={topic.id} className="mt-10">
          <div className="grid gap-8 rounded-xl border border-line bg-surface p-8 shadow-warm-lg md:grid-cols-[1fr_1.2fr] md:p-12">
            <div className="flex flex-col gap-4">
              <IconTile name={topic.icon} tone="blue" size="xl" />
              <h3 className="font-display text-h2 font-500">{topic.title}</h3>
              <p className="measure text-lead text-muted">{topic.summary}</p>
              <div className="mt-2">
                <Button to="/webinars" icon="arrowRight">
                  Find a webinar on this
                </Button>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-small font-800 uppercase tracking-wide text-bark-600">What to know</p>
              <ul className="flex flex-col gap-4">
                {topic.points.map((p, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 shrink-0 text-secondary">
                      <Icon name="checkCircle" size={22} />
                    </span>
                    <span className="text-body text-bark-700">{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-2 rounded-md border border-line bg-surface-alt/60 p-4">
                <p className="flex items-center gap-2 text-small text-bark-700">
                  <Icon name="play" size={16} className="text-primary" />
                  Related webinar: <span className="font-700">{topic.webinar}</span>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* All topics at a glance */}
      <Section tone="alt">
        <SectionHead eyebrow="Browse everything" title="All the basics, in one place" />
        <Stagger className="mt-12 grid gap-6 md:grid-cols-2">
          {estateTopics.map((t) => (
            <StaggerItem key={t.id}>
              <Card
                interactive
                as="button"
                onClick={() => {
                  setActive(t.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="flex w-full items-start gap-4 text-left shadow-warm"
              >
                <IconTile name={t.icon} tone="green" size="lg" />
                <span className="flex flex-col gap-1">
                  <span className="font-display text-h4 font-600">{t.title}</span>
                  <span className="text-body text-bark-600">{t.summary}</span>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-button font-700 text-primary">
                    Read this <Icon name="arrowRight" size={16} />
                  </span>
                </span>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-10">
          <Alert tone="info" title="A gentle reminder">
            These explainers describe how things generally work. They aren't legal, tax, or investment advice,
            and they don't recommend a specific plan for your situation. For your questions, a free webinar or
            a 1-on-1 session is the right next step.
          </Alert>
        </Reveal>
      </Section>

      <CtaBand
        eyebrow="Ready to hear it live?"
        title="See it explained in a free webinar"
        body="Reading is a great start. A webinar lets you ask questions and hear it in plain English from a real educator."
        image={IMG.learning}
      />
    </>
  );
}
