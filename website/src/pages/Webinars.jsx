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
import { ChipRow } from "../components/ui/Chip";
import { Stagger, StaggerItem } from "../components/motion/Stagger";
import { webinars, TOPICS, LANGUAGES, DATE_RANGES, STATUSES } from "../data/webinars";
import { IMG } from "../data/images";

export default function Webinars() {
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("all");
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
      const okStatus = status === "all" || w.status === status;
      const okTopic = topic === "all" || w.topic === topic;
      const okLang = language === "all" || w.language === language;
      const okRange = range === "all" || w.range === range || (range === "month" && w.range === "week");
      const okQuery =
        !query.trim() ||
        w.title.toLowerCase().includes(query.toLowerCase()) ||
        w.blurb.toLowerCase().includes(query.toLowerCase());
      return okStatus && okTopic && okLang && okRange && okQuery;
    });
  }, [status, topic, language, range, query]);

  const clearAll = () => {
    setStatus("all");
    setTopic("all");
    setLanguage("all");
    setRange("all");
    setQuery("");
  };

  const hasFilters = status !== "all" || topic !== "all" || language !== "all" || range !== "all" || query.trim();
  const isReplay = reserved?.status === "completed";
  const isLive = reserved?.status === "live";

  return (
    <>
      <PageHeader
        eyebrow="Free webinars"
        title="Learn estate planning, without the jargon"
        mark="without the jargon"
        intro="Every webinar is free and led by a real educator. Come with questions, leave with clarity — no commitment to do anything next. Past sessions stay free to replay."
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
        {/* Status filter — the quick row, above the detailed filters */}
        <ChipRow label="Show" options={STATUSES} value={status} onChange={setStatus} />

        {/* Filters */}
        <div className="mt-8 rounded-lg border border-line bg-surface-alt/60 p-6 md:p-8">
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
            <ChipRow label="Topic" options={TOPICS} value={topic} onChange={setTopic} />
            <ChipRow label="When" options={DATE_RANGES} value={range} onChange={setRange} />
            <ChipRow label="Language" options={LANGUAGES} value={language} onChange={setLanguage} />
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

      {/* Reserve / replay confirmation (mock) */}
      <Modal
        open={!!reserved}
        onClose={() => setReserved(null)}
        title={isReplay ? "Your replay is ready" : isLive ? "Joining the live session" : "Your seat is reserved"}
      >
        {reserved && (
          <div className="flex flex-col gap-4">
            <Alert tone="success" title={isReplay ? "Free to watch, anytime" : "You're all set — no payment needed"}>
              {isReplay
                ? "On the real site the replay would start here, free, at your pace. (This is a prototype — no video is loaded.)"
                : isLive
                  ? "On the real site you'd join the room right now. (This is a prototype — no session is actually joined.)"
                  : "We've saved you a free seat. A calm reminder will arrive before it starts. (This is a prototype — no email is actually sent.)"}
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
