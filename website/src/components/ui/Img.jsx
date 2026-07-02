import { useState } from "react";
import WarmImage from "./WarmImage";

/*
  Img — real warm photography with the YWYW treatment:
  16px corners, soft warm shadow, optional warm bottom scrim for text legibility, gentle warm tint.
  Lazy-loaded, blur-up fade-in. If a URL ever fails, it falls back to the on-brand WarmImage
  gradient so a broken box can never appear.
*/
export default function Img({
  src,
  alt,
  caption, // used for the fallback label
  scene = "family", // fallback scene
  className = "",
  imgClassName = "",
  rounded = "rounded-lg",
  shadow = "shadow-warm",
  scrim = false, // warm bottom gradient when text sits over the image
  tint = true, // subtle warm unifying tint
  children,
  ...rest
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed || !src) {
    return (
      <WarmImage scene={scene} caption={caption || alt || "photo"} className={[className, rounded, shadow].join(" ")} scrim={scrim} rounded={rounded}>
        {children}
      </WarmImage>
    );
  }

  return (
    <figure className={["relative overflow-hidden", rounded, shadow, className].join(" ")} {...rest}>
      {/* Soft cream placeholder while the photo decodes — no empty white flash. */}
      {!loaded && <span className="absolute inset-0 bg-surface-alt motion-safe:animate-pulse" aria-hidden="true" />}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={[
          "h-full w-full object-cover transition-[opacity,transform] duration-700 ease-brand",
          loaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.02]",
          imgClassName,
        ].join(" ")}
      />
      {/* Gentle warm tint to unify imagery with the brand. */}
      {tint && <span className="pointer-events-none absolute inset-0 bg-accent/[0.06] mix-blend-multiply" aria-hidden="true" />}
      {/* Warm bottom scrim for legibility when text sits over the photo. */}
      {scrim && (
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-overlay/70 via-overlay/20 to-transparent" aria-hidden="true" />
      )}
      {children && <div className="absolute inset-0">{children}</div>}
    </figure>
  );
}
