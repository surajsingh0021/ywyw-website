import Icon from "./Icon";

/*
  Badge / Pill — quiet labels. Meaning never carried by colour alone (icon or text always present).
*/
const tones = {
  neutral: "bg-surface-alt text-bark-700 border-line",
  blue: "bg-primary/10 text-primary border-primary/20",
  green: "bg-secondary/15 text-bark-700 border-secondary/30",
  clay: "bg-accent/10 text-accent-deep border-accent/25",
  success: "bg-success/10 text-success border-success/25",
  warning: "bg-warning/10 text-bark-700 border-warning/30",
  info: "bg-info/10 text-info border-info/25",
};

export default function Badge({ children, tone = "neutral", icon, className = "" }) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-small font-700",
        tones[tone],
        className,
      ].join(" ")}
    >
      {icon && <Icon name={icon} size={14} />}
      {children}
    </span>
  );
}
