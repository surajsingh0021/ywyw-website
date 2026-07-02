import Icon from "./Icon";

/*
  IconTile — a larger, characterful "duotone" icon in a soft tinted tile with an inset ring
  and a faint inner highlight (warm depth, not a flat chip). Replaces tiny thin icons.
*/
const tones = {
  blue: "bg-primary/10 text-primary ring-primary/15",
  green: "bg-secondary/16 text-secondary ring-secondary/20",
  clay: "bg-accent/14 text-accent ring-accent/20",
  cream: "bg-cream-50/10 text-secondary ring-cream-50/15", // for dark sections
};

const sizes = {
  md: { box: "h-14 w-14 rounded-lg", icon: 26 },
  lg: { box: "h-16 w-16 rounded-lg", icon: 30 },
  xl: { box: "h-20 w-20 rounded-xl", icon: 38 },
};

export default function IconTile({ name, tone = "blue", size = "md", className = "", strokeWidth = 1.8 }) {
  const s = sizes[size];
  return (
    <span
      className={[
        "relative inline-flex shrink-0 items-center justify-center ring-1 ring-inset shadow-soft",
        "before:absolute before:inset-x-2 before:top-1 before:h-1/3 before:rounded-full before:bg-white/25 before:blur-sm before:content-['']",
        tones[tone],
        s.box,
        className,
      ].join(" ")}
    >
      <Icon name={name} size={s.icon} strokeWidth={strokeWidth} className="relative" />
    </span>
  );
}
