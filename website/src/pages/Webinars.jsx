import { useEffect, useMemo, useState } from "react";
import PageHeader from "../components/common/PageHeader";
import WebinarCard from "../components/common/WebinarCard";
import Section from "../components/ui/Section";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Icon from "../components/ui/Icon";
import Modal from "../components/ui/Modal";
import Alert from "../components/ui/Alert";
import { CardSkeleton } from "../components/ui/Skeleton";
import { Input } from "../components/ui/Field";
import Img from "../components/ui/Img";
import IconTile from "../components/ui/IconTile";
import { Stagger, StaggerItem } from "../components/motion/Stagger";
import { webinars, TOPICS, LANGUAGES, DATE_RANGES } from "../data/webinars";
import { IMG } from "../data/images";

/* A small calm filter group (chips). Active carried by colour + weight + fill, not colour alone. */
function FilterRow({ label, options, value, onChange }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-small font-700 text-bark-700">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const active = o.id === value;
          return (
            <button
              key={o.id}
              onClick={() => onChange(o.id)}
              aria-pressed={active}
              className={[
                "min-h-11 rounded-pill border px-4 py-2 text-small font-700 transition-colors duration-brand ease-brand cursor-pointer",
                active
                  ? "border-primary bg-primary text-primary-ink"
                  : "border-line bg-surface text-bark-700 hover:border-primary hover:text-primary",
              ].join(" ")}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Webinars() {
  const [loading, setLoading] = useState(true);
  const [topic, setTopic] = useState("all");
  const [language, setLanguage] = useState("all");
  const [range, setRange] = useState("all");
  const [query, setQuery] = useState("");
  const [reserved, setReserved] = useState(null);

  // Simulate a calm load (skeletons) — front-end only.
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    return webinars.filter((w) => {
      const okTopic = topic === "all" || w.topic === topic;
      const okLang = language === "all" || w.language === language;
      const okRange = range === "all" || w.range === range || (range === "month" && w.range === "week");
      const okQuery =
        !query.trim() ||
        w.title.toLowerCase().includes(query.toLowerCase()) ||
        w.blurb.toLowerCase().includes(query.toLowerCase());
      return okTopic && okLang && okRange && okQuery;
    });
  }, [topic, language, range, query]);

  const clearAll = () => {
    setTopic("all");
    setLanguage("all");
    setRange("all");
    setQuery("");
  };

  const hasFilters = topic !== "all" || language !== "all" || range !== "all" || query.trim();

  return (
    <>
      <PageHeader
        eyebrow="Free webinars"
        title="Learn estate planning, in plain English"
        mark="in plain English"
        intro="Every webinar is free and led by a real educator. Come with questions, leave with clarity — no commitment to do anything next."
        aside={
          <div className="relative">
            <Img {...IMG.learning} caption="learning together" className="aspect-[4/3] w-full" shadow="shadow-warm-xl" rounded="rounded-xl" />
            <div aria-hidden="true" className="absolute -bottom-3 -left-3 -z-10 h-24 w-24 rounded-xl bg-accent/15" />
          </div>
        }
      >
        <Badge tone="green" icon="check">Always free</Badge>
        <Badge tone="blue" icon="clock">About 45 minutes</Badge>
        <Badge tone="clay" icon="globe">English &amp; Spanish</Badge>
      </PageHeader>

      <Section pad="default">
        {/* Filters */}
        <div className="rounded-lg border border-line bg-surface-alt/60 p-6 md:p-8">
          <div className="mb-6 max-w-md">
            <Input
              label="Search webinars"
              icon="search"
              placeholder="Try “guardianship” or “trust”"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <FilterRow label="Topic" options={TOPICS} value={topic} onChange={setTopic} />
            <FilterRow label="When" options={DATE_RANGES} value={range} onChange={setRange} />
            <FilterRow label="Language" options={LANGUAGES} value={language} onChange={setLanguage} />
          </div>
          {hasFilters && (
            <div className="mt-6 flex items-center gap-3">
              <Button variant="ghost" size="sm" iconLeft="x" onClick={clearAll}>
                Clear filters
              </Button>
              <span className="text-small text-bark-600">
                Showing {filtered.length} of {webinars.length}
              </span>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="mt-12">
          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-live="polite">
              {Array.from({ length: 6 }).map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((w) => (
                <StaggerItem key={w.id} className="h-full">
                  <WebinarCard webinar={w} onReserve={setReserved} />
                </StaggerItem>
              ))}
            </Stagger>
          ) : (
            /* Empty state — warm copy + a clear next step, never a dead end. */
            <div className="mx-auto max-w-prose rounded-xl border border-line bg-surface p-8 text-center shadow-warm md:p-16">
              <IconTile name="search" tone="clay" size="xl" className="mx-auto" />
              <h2 className="mt-8 font-display text-h2 font-500">No webinars match those filters yet</h2>
              <p className="measure mx-auto mt-3 text-body text-bark-600">
                New sessions are added often. Try widening your filters, or tell us what you'd like to learn
                and we'll point you to the next one.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button onClick={clearAll} iconLeft="arrowLeft">
                  Clear filters
                </Button>
                <Button to="/contact" variant="outline">
                  Suggest a topic
                </Button>
              </div>
            </div>
          )}
        </div>
      </Section>

      {/* Closing reassurance */}
      <Section tone="alt" pad="tight">
        <Alert tone="info" title="A note on what these are">
          Webinars are educational. They explain how things work in plain English — they don't give you legal,
          tax, or investment advice, and no one will tell you which plan is right for you. When you're ready,
          a real person can guide you one-on-one.
        </Alert>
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
              <p className="mt-1 flex items-center gap-2 text-small text-bark-700">
                <Icon name="user" size={16} className="text-primary" /> {reserved.host}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => setReserved(null)} fullWidth>
                Done
              </Button>
              <Button to="/get-started" variant="outline" fullWidth>
                Not sure where to start?
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
