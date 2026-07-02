import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import PageHeader from "../components/common/PageHeader";
import Section from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import Reveal from "../components/motion/Reveal";
import { Stagger, StaggerItem } from "../components/motion/Stagger";
import { brandTransition } from "../motion/tokens";
import { startPaths } from "../data/content";

/*
  Get Started — a warm "where are you starting?" chooser that routes to one clear first step
  (usually a free webinar). Calm, guiding, one path. No quiz fatigue, no urgency.
*/
export default function GetStarted() {
  const reduce = useReducedMotion();
  const [chosen, setChosen] = useState(null);
  const path = startPaths.find((p) => p.id === chosen);

  return (
    <>
      <PageHeader
        eyebrow="Get started"
        title="Where are you starting from?"
        mark="starting from"
        intro="There's no wrong answer and no commitment. Pick the line that sounds most like you, and we'll point you to one calm first step."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Chooser */}
          <Stagger className="flex flex-col gap-4">
            {startPaths.map((p) => {
              const active = p.id === chosen;
              return (
                <StaggerItem key={p.id}>
                  <button
                    onClick={() => setChosen(p.id)}
                    aria-pressed={active}
                    className={[
                      "flex w-full items-center gap-4 rounded-lg border p-5 text-left transition-colors duration-brand ease-brand cursor-pointer",
                      active ? "border-primary bg-primary/5 shadow-soft" : "border-line bg-surface hover:border-primary/50",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "flex h-14 w-14 shrink-0 items-center justify-center rounded-lg shadow-soft ring-1 ring-inset transition-colors duration-brand ease-brand",
                        active ? "bg-primary text-primary-ink ring-primary/20" : "bg-secondary/16 text-secondary ring-secondary/20",
                      ].join(" ")}
                    >
                      <Icon name={p.icon} size={28} strokeWidth={1.8} />
                    </span>
                    <span className="flex-1 font-display text-h4 font-600 text-ink">{p.label}</span>
                    <span className={active ? "text-primary" : "text-muted"}>
                      <Icon name={active ? "checkCircle" : "chevronRight"} size={22} />
                    </span>
                  </button>
                </StaggerItem>
              );
            })}
          </Stagger>

          {/* Result */}
          <div>
            <div className="sticky top-24">
              <AnimatePresence mode="wait">
                {path ? (
                  <motion.div
                    key={path.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={brandTransition}
                  >
                    <Card className="flex flex-col gap-5">
                      <span className="eyebrow">Your calm first step</span>
                      <p className="font-display text-h3 font-500 leading-snug">{path.note}</p>
                      {path.webinar ? (
                        <div className="rounded-md border border-line bg-surface-alt/60 p-4">
                          <p className="text-small font-800 uppercase tracking-wide text-bark-600">Suggested webinar</p>
                          <p className="mt-1 flex items-start gap-2 font-700 text-bark-700">
                            <Icon name="play" size={18} className="mt-0.5 shrink-0 text-primary" />
                            {path.webinar}
                          </p>
                        </div>
                      ) : (
                        <div className="rounded-md border border-line bg-surface-alt/60 p-4">
                          <p className="flex items-start gap-2 font-700 text-bark-700">
                            <Icon name="book" size={18} className="mt-0.5 shrink-0 text-primary" />
                            Browse all free webinars and learn at your own pace.
                          </p>
                        </div>
                      )}
                      <div className="flex flex-col gap-3">
                        <Button to="/webinars" size="lg" fullWidth icon="arrowRight">
                          {path.webinar ? "See this webinar" : "Browse free webinars"}
                        </Button>
                        <Button to="/myconsultation" variant="outline" fullWidth>
                          Or talk to a real person
                        </Button>
                      </div>
                      <p className="flex items-center gap-2 text-small text-bark-600">
                        <Icon name="shield" size={16} className="text-secondary" />
                        Educational service, not a law firm. No pressure to do anything next.
                      </p>
                    </Card>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={brandTransition}
                  >
                    <Card className="flex flex-col items-center gap-4 border-dashed text-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-alt text-muted">
                        <Icon name="compass" size={28} />
                      </span>
                      <h2 className="font-display text-h3 font-500">Pick one to begin</h2>
                      <p className="measure text-body text-bark-600">
                        Choose the option on the left that feels closest. We'll suggest a calm first step — almost
                        always a free webinar.
                      </p>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Section>

      {/* Reassurance */}
      <Section tone="alt" pad="tight">
        <Reveal>
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <p className="measure text-lead text-bark-700">
              Still not sure? That's okay. The free webinar is always a safe, no-pressure place to start.
            </p>
            <Button to="/webinars" icon="arrowRight">
              Just show me the webinars
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
