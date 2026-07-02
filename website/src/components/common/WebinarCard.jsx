import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import Icon from "../ui/Icon";

/*
  WebinarCard — one webinar, one card. Topic + language badges (icon + text, never colour alone),
  plain-English blurb, free seat CTA. "Filling up" is a neutral note, NOT urgency/scarcity theatre.
*/
export default function WebinarCard({ webinar, onReserve }) {
  const w = webinar;
  return (
    <Card interactive className="flex h-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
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
            {w.date} · {w.time}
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
        <Button size="sm" icon="arrowRight" onClick={() => onReserve?.(w)}>
          Reserve seat
        </Button>
      </div>
    </Card>
  );
}
