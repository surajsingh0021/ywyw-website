import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import { STATUS_META } from "../../data/webinars";

/*
  WebinarCard — one webinar, one card. Status + topic + language badges (icon + text,
  never colour alone), jargon-free blurb, free seat CTA. Completed sessions offer a
  replay instead of a seat. "Filling up" is a neutral note, NOT urgency/scarcity theatre.
*/
export default function WebinarCard({ webinar, onReserve }) {
  const w = webinar;
  const status = STATUS_META[w.status] || STATUS_META.scheduled;
  const isPast = w.status === "completed";
  const isLive = w.status === "live";

  return (
    <Card interactive className="flex h-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={status.tone} icon={status.icon}>
          {status.label}
        </Badge>
        <Badge tone="blue" icon="book">
          {w.topicLabel}
        </Badge>
        <Badge tone="green" icon="globe">
          {w.languageLabel}
        </Badge>
        <Badge tone="clay">Free</Badge>
      </div>

      <h3 className="font-display text-h3 font-500 leading-tight text-ink">{w.title}</h3>

      <p className="measure text-body text-bark-600">{w.blurb}</p>

      <dl className="mt-auto flex flex-col gap-2 border-t border-line pt-4 text-small text-bark-700">
        <div className="flex items-center gap-2">
          <Icon name="calendar" size={16} className="text-primary" />
          <dt className="sr-only">Date</dt>
          <dd>
            {isPast ? `Aired ${w.date}` : `${w.date} · ${w.time}`}
          </dd>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="clock" size={16} className="text-primary" />
          <dt className="sr-only">Length</dt>
          <dd>{w.durationMin} minutes</dd>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="user" size={16} className="text-primary" />
          <dt className="sr-only">Host</dt>
          <dd>{w.host}</dd>
        </div>
      </dl>

      <div className="flex items-center justify-between gap-4 pt-2">
        <span className="text-small text-bark-600">{w.seatsNote}</span>
        {isPast ? (
          <Button size="sm" variant="outline" iconLeft="replay" onClick={() => onReserve?.(w)}>
            Watch replay
          </Button>
        ) : (
          <Button size="sm" icon="arrowRight" onClick={() => onReserve?.(w)}>
            {isLive ? "Join live" : "Reserve seat"}
          </Button>
        )}
      </div>
    </Card>
  );
}
