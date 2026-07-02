import { useState } from "react";
import PageHeader from "../components/common/PageHeader";
import Section, { SectionHead } from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Icon from "../components/ui/Icon";
import Alert from "../components/ui/Alert";
import IconTile from "../components/ui/IconTile";
import Img from "../components/ui/Img";
import { Input } from "../components/ui/Field";
import Reveal from "../components/motion/Reveal";
import { Stagger, StaggerItem } from "../components/motion/Stagger";
import { consultTypes } from "../data/content";
import { IMG } from "../data/images";

const expectations = [
  { icon: "users", title: "A real person, not a script", body: "A friendly guide who knows estate planning and explains it like a neighbour would." },
  { icon: "compass", title: "Your questions, your pace", body: "We follow your lead. No rushing, no pressure to decide anything on the call." },
  { icon: "shield", title: "Education, not advice", body: "We explain how things work. We won't tell you which product to buy — that stays your choice." },
];

// Mock booking data.
const DAYS = [
  { id: "jul-09", label: "Wed", date: "Jul 9" },
  { id: "jul-10", label: "Thu", date: "Jul 10" },
  { id: "jul-11", label: "Fri", date: "Jul 11" },
  { id: "jul-14", label: "Mon", date: "Jul 14" },
  { id: "jul-15", label: "Tue", date: "Jul 15" },
];
const SLOTS = ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM"];

export default function Consultations() {
  const [type, setType] = useState(consultTypes[1].id);
  const [day, setDay] = useState(null);
  const [slot, setSlot] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [booked, setBooked] = useState(false);

  const selectedType = consultTypes.find((t) => t.id === type);
  const ready = day && slot && name.trim() && email.includes("@");

  const book = (e) => {
    e.preventDefault();
    if (ready) setBooked(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="1-on-1 consultations"
        title="Talk it through with a real person"
        mark="a real person"
        intro="A calm, guided session — just you and someone who can answer your questions and walk you through the next step, whenever you're ready."
        aside={
          <div className="relative">
            <Img {...IMG.conversation} caption="a guided 1-on-1 session" className="aspect-[4/3] w-full" shadow="shadow-warm-xl" rounded="rounded-xl" />
            <div aria-hidden="true" className="absolute -bottom-3 -right-3 -z-10 h-24 w-24 rounded-xl bg-secondary/15" />
          </div>
        }
      >
        <Badge tone="blue" icon="user">Real human guidance</Badge>
        <Badge tone="green" icon="heart">No pressure</Badge>
      </PageHeader>

      {/* What to expect */}
      <Section>
        <SectionHead
          eyebrow="What to expect"
          title="A friendly conversation, not a sales call"
          intro="Here's who's on the call and how it tends to go."
        />
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {expectations.map((x) => (
            <StaggerItem key={x.title}>
              <Card className="flex h-full flex-col gap-4 shadow-warm">
                <IconTile name={x.icon} tone="blue" size="lg" />
                <h3 className="font-display text-h3 font-500">{x.title}</h3>
                <p className="text-body text-bark-600">{x.body}</p>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Booking */}
      <Section tone="alt" id="book">
        <SectionHead
          eyebrow="Book a session"
          title="Pick a time that suits you"
          intro="Choose the kind of session, then a day and time. You can change it later — there's no commitment."
        />

        {booked ? (
          <Reveal className="mt-12">
            <Card className="mx-auto max-w-prose text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
                <Icon name="checkCircle" size={34} />
              </span>
              <h3 className="mt-6 font-display text-h2 font-500">Your session is booked</h3>
              <p className="measure mx-auto mt-3 text-body text-bark-600">
                We've held <strong className="text-bark-700">{selectedType.title}</strong> for{" "}
                <strong className="text-bark-700">{DAYS.find((d) => d.id === day)?.date}</strong> at{" "}
                <strong className="text-bark-700">{slot}</strong>. A confirmation would normally arrive by email.
                (This is a prototype — nothing is actually sent.)
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button onClick={() => { setBooked(false); setDay(null); setSlot(null); }} variant="outline" iconLeft="arrowLeft">
                  Book another
                </Button>
                <Button to="/estate-planning" icon="arrowRight">
                  Learn while you wait
                </Button>
              </div>
            </Card>
          </Reveal>
        ) : (
          <form onSubmit={book} className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Left: choices */}
            <div className="flex flex-col gap-8">
              {/* Session type */}
              <fieldset>
                <legend className="mb-4 text-h4 font-700 text-ink">1. Choose a session</legend>
                <div className="grid gap-4 sm:grid-cols-3">
                  {consultTypes.map((t) => {
                    const active = t.id === type;
                    return (
                      <button
                        type="button"
                        key={t.id}
                        onClick={() => setType(t.id)}
                        aria-pressed={active}
                        className={[
                          "flex h-full flex-col gap-2 rounded-lg border p-5 text-left transition-colors duration-brand ease-brand cursor-pointer",
                          active ? "border-primary bg-primary/5 shadow-soft" : "border-line bg-surface hover:border-primary/50",
                        ].join(" ")}
                      >
                        <span className="flex items-center justify-between">
                          <span className="font-display text-h4 font-600">{t.title}</span>
                          {active && <Icon name="checkCircle" size={20} className="text-primary" />}
                        </span>
                        <span className="text-small text-bark-600">{t.durationMin} minutes</span>
                        <span className="text-small font-700 text-bark-700">{t.price}</span>
                        <span className="mt-1 text-small text-bark-600">{t.body}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Day */}
              <fieldset>
                <legend className="mb-4 text-h4 font-700 text-ink">2. Pick a day</legend>
                <div className="flex flex-wrap gap-3">
                  {DAYS.map((d) => {
                    const active = d.id === day;
                    return (
                      <button
                        type="button"
                        key={d.id}
                        onClick={() => setDay(d.id)}
                        aria-pressed={active}
                        className={[
                          "flex min-h-11 w-20 flex-col items-center justify-center rounded-md border px-2 py-3 transition-colors duration-brand ease-brand cursor-pointer",
                          active ? "border-primary bg-primary text-primary-ink" : "border-line bg-surface text-bark-700 hover:border-primary",
                        ].join(" ")}
                      >
                        <span className="text-small font-700">{d.label}</span>
                        <span className="text-small">{d.date}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Time */}
              <fieldset>
                <legend className="mb-4 text-h4 font-700 text-ink">3. Pick a time</legend>
                {day ? (
                  <div className="flex flex-wrap gap-3">
                    {SLOTS.map((s) => {
                      const active = s === slot;
                      return (
                        <button
                          type="button"
                          key={s}
                          onClick={() => setSlot(s)}
                          aria-pressed={active}
                          className={[
                            "min-h-11 rounded-md border px-5 py-2 text-button font-700 transition-colors duration-brand ease-brand cursor-pointer",
                            active ? "border-primary bg-primary text-primary-ink" : "border-line bg-surface text-bark-700 hover:border-primary",
                          ].join(" ")}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="rounded-md border border-dashed border-line bg-surface px-4 py-6 text-center text-body text-bark-600">
                    Pick a day above to see open times.
                  </p>
                )}
              </fieldset>
            </div>

            {/* Right: summary + details */}
            <div>
              <Card className="sticky top-24 flex flex-col gap-5">
                <h3 className="font-display text-h3 font-500">Your session</h3>
                <dl className="flex flex-col gap-3 border-y border-line py-4 text-body">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-bark-600">Type</dt>
                    <dd className="font-700 text-bark-700">{selectedType.title}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-bark-600">Length</dt>
                    <dd className="font-700 text-bark-700">{selectedType.durationMin} min</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-bark-600">When</dt>
                    <dd className="font-700 text-bark-700">
                      {day ? `${DAYS.find((d) => d.id === day)?.date}, ${slot || "—"}` : "Not chosen yet"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-bark-600">Price</dt>
                    <dd className="font-700 text-bark-700">{selectedType.price}</dd>
                  </div>
                </dl>
                <Input
                  label="Your name"
                  placeholder="First and last name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
                <Input
                  label="Email"
                  type="email"
                  icon="mail"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
                <Button type="submit" fullWidth size="lg" icon="arrowRight" disabled={!ready}>
                  Book my session
                </Button>
                <p className="text-small text-bark-600">
                  {ready ? "Looks good — you can change this anytime." : "Choose a day, time, and your details to continue."}
                </p>
              </Card>
            </div>
          </form>
        )}
      </Section>

      <Section pad="tight">
        <Alert tone="info" title="What sessions cost">
          The <strong>intro chat is free</strong> — a no-pressure way to meet us. Pricing for the guided and
          family sessions is shown as <strong>[pricing placeholder]</strong> while it's being finalised. Either
          way, it's a guided, educational conversation — never a personal legal or financial recommendation.
        </Alert>
      </Section>
    </>
  );
}
