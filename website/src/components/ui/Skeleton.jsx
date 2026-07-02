/*
  Skeleton — quiet loading placeholder (soft pulse, never flashy).
  Honours reduced motion automatically via the `motion-reduce` utility.
*/
export default function Skeleton({ className = "", rounded = "rounded-md" }) {
  return (
    <div
      className={["bg-sand-200/70 motion-safe:animate-pulse", rounded, className].join(" ")}
      aria-hidden="true"
    />
  );
}

/* A pre-composed skeleton for a webinar/list card. */
export function CardSkeleton() {
  return (
    <div className="rounded-lg border border-line/60 bg-surface p-6 shadow-soft">
      <div className="flex items-center gap-2">
        <Skeleton className="h-6 w-24" rounded="rounded-pill" />
        <Skeleton className="h-6 w-20" rounded="rounded-pill" />
      </div>
      <Skeleton className="mt-4 h-6 w-3/4" />
      <Skeleton className="mt-3 h-4 w-1/2" />
      <Skeleton className="mt-6 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-5/6" />
      <div className="mt-6 flex items-center justify-between">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-11 w-32" rounded="rounded-md" />
      </div>
    </div>
  );
}
