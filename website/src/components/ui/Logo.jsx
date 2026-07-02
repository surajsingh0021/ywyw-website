import { Link } from "react-router-dom";

/*
  Logo — ALWAYS full original colour, clear space respected, never recoloured or knocked to white
  on coloured surfaces (brand rule §1.8). The white variant exists only for the dark footer band.
  Uses the real brand SVG from /public.
*/
export default function Logo({ variant = "color", className = "", withWordmark = true, to = "/" }) {
  const src = variant === "white" ? "/logo-white.svg" : "/logo-color.svg";

  const content = (
    <span className="inline-flex items-center gap-3">
      <img
        src={src}
        alt="YWYW — Your Will, Your Way"
        className="h-11 w-11 shrink-0"
        width="44"
        height="44"
      />
      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={[
              "font-display text-h4 font-600 tracking-tight",
              variant === "white" ? "text-cream-50" : "text-ink",
            ].join(" ")}
          >
            Your Will, Your Way
          </span>
          <span
            className={[
              "font-sans text-caption font-700 uppercase tracking-[0.18em]",
              variant === "white" ? "text-cream-100/70" : "text-muted",
            ].join(" ")}
          >
            Estate planning, in plain English
          </span>
        </span>
      )}
    </span>
  );

  if (to) {
    return (
      <Link to={to} className={["inline-flex items-center rounded-md", className].join(" ")} aria-label="YWYW home">
        {content}
      </Link>
    );
  }
  return <span className={className}>{content}</span>;
}
