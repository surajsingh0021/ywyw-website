import Icon from "./Icon";

/*
  Chip — the calm selectable pill used by every filter row (Webinars, Products…).
  Active state carried by fill + weight + aria-pressed, never colour alone.
  ≥44px target, brand-ease colour transition. One system, every page.
*/
export default function Chip({ active = false, onClick, icon, children, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={[
        "inline-flex min-h-11 items-center gap-1.5 rounded-pill border px-4 py-2 text-small font-700",
        "transition-colors duration-brand ease-brand cursor-pointer",
        active
          ? "border-primary bg-primary text-primary-ink"
          : "border-line bg-surface text-bark-700 hover:border-primary hover:text-primary",
        className,
      ].join(" ")}
    >
      {icon && <Icon name={icon} size={15} />}
      {children}
    </button>
  );
}

/* A labelled row of chips — the shared filter pattern. */
export function ChipRow({ label, options, value, onChange }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-small font-700 text-bark-700">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <Chip key={o.id} active={o.id === value} onClick={() => onChange(o.id)} icon={o.icon}>
            {o.label}
          </Chip>
        ))}
      </div>
    </div>
  );
}
