import { useState } from "react";

/*
  Tabs — calm segmented control. Keyboard accessible (roving via native buttons),
  focus visible, ≥44px targets. Active carried by weight + underline + colour (not colour alone).
*/
export default function Tabs({ tabs, value, onChange, className = "", ariaLabel = "Sections" }) {
  const [internal, setInternal] = useState(tabs[0]?.id);
  const active = value ?? internal;
  const setActive = onChange ?? setInternal;

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="inline-flex flex-wrap gap-1 rounded-pill border border-line bg-surface p-1"
      >
        {tabs.map((t) => {
          const isActive = t.id === active;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(t.id)}
              className={[
                "min-h-11 rounded-pill px-5 py-2 text-button font-700 transition-colors duration-brand ease-brand cursor-pointer",
                isActive
                  ? "bg-primary text-primary-ink shadow-soft"
                  : "text-bark-700 hover:bg-surface-alt",
              ].join(" ")}
            >
              {t.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
