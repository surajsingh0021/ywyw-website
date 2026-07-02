/*
  WarmImage — an honest, on-brand placeholder for real-family, golden-hour photography.
  (Per art direction we never use stock lawyers/gavels/suits. Real photos drop in later;
  until then this communicates the intended warmth without faking a stat or a stock image.)
  16px corners, warm tint, optional bottom scrim for text legibility.
*/
const scenes = {
  // Multigenerational silhouette at home, warm window light.
  family: (
    <g>
      <circle cx="120" cy="120" r="46" style={{ fill: "rgb(var(--c-accent))" }} opacity="0.28" />
      <g style={{ stroke: "rgb(var(--c-ink))" }} strokeOpacity="0.35" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="150" cy="150" r="14" />
        <path d="M132 210c0-16 8-26 18-26s18 10 18 26" />
        <circle cx="196" cy="158" r="11" />
        <path d="M182 210c0-12 6-20 14-20s14 8 14 20" />
        <circle cx="226" cy="164" r="8" />
        <path d="M216 210c0-9 4-15 10-15s10 6 10 15" />
      </g>
    </g>
  ),
  // Home + heart motif.
  home: (
    <g style={{ stroke: "rgb(var(--c-primary))" }} strokeOpacity="0.4" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M120 175l65-46 65 46" />
      <path d="M138 165v55h94v-55" />
      <path d="M168 220v-32h34v32" />
      <path d="M185 96c6-8 22-6 22 6 0 8-11 15-22 22-11-7-22-14-22-22 0-12 16-14 22-6z" style={{ stroke: "rgb(var(--c-accent))" }} strokeOpacity="0.5" />
    </g>
  ),
  // Hands / conversation.
  hands: (
    <g style={{ stroke: "rgb(var(--c-secondary))" }} strokeOpacity="0.5" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M120 150c14-10 30-10 46 0l20 14" />
      <path d="M254 150c-14-10-30-10-46 0l-20 14" />
      <path d="M150 178c12 14 56 14 70 0" style={{ stroke: "rgb(var(--c-accent))" }} strokeOpacity="0.45" />
    </g>
  ),
  // Calm document / plan motif.
  plan: (
    <g style={{ stroke: "rgb(var(--c-primary))" }} strokeOpacity="0.4" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="150" y="96" width="86" height="116" rx="8" />
      <path d="M166 124h54M166 144h54M166 164h40" />
      <path d="M150 188l16 16 30-32" style={{ stroke: "rgb(var(--c-secondary))" }} strokeOpacity="0.55" />
    </g>
  ),
};

export default function WarmImage({
  scene = "family",
  caption = "family photo placeholder",
  className = "",
  scrim = false,
  rounded = "rounded-lg",
  children,
}) {
  // Same rule as Img: don't fight a caller-supplied position utility.
  const positioned = /\b(absolute|fixed|sticky)\b/.test(className);
  return (
    <div className={[positioned ? "" : "relative", "overflow-hidden", rounded, className].join(" ")}>
      <svg viewBox="0 0 370 280" className="h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`[${caption}]`}>
        <defs>
          {/* Theme-aware stops: warm cream in light, warm dusk surfaces in dark. */}
          <linearGradient id={`warm-${scene}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: "rgb(var(--c-surface-alt))" }} />
            <stop offset="0.55" style={{ stopColor: "rgb(var(--c-bg))" }} />
            <stop offset="1" style={{ stopColor: "rgb(var(--c-sand-200))" }} />
          </linearGradient>
          <radialGradient id={`glow-${scene}`} cx="0.7" cy="0.25" r="0.8">
            <stop offset="0" style={{ stopColor: "rgb(var(--c-accent))" }} stopOpacity="0.22" />
            <stop offset="1" style={{ stopColor: "rgb(var(--c-accent))" }} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="370" height="280" fill={`url(#warm-${scene})`} />
        <rect width="370" height="280" fill={`url(#glow-${scene})`} />
        {scenes[scene] || scenes.family}
      </svg>
      {scrim && <div className="absolute inset-0 bg-gradient-to-t from-overlay/55 via-overlay/10 to-transparent" />}
      <span className="absolute bottom-2 left-3 select-none font-sans text-caption font-700 text-bark-700/45">
        [{caption}]
      </span>
      {children && <div className="absolute inset-0">{children}</div>}
    </div>
  );
}
