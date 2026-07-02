import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import Img from "../components/ui/Img";
import Reveal from "../components/motion/Reveal";
import { IMG } from "../data/images";

/*
  404 — on-brand, calm, with a clear way back. No alarm, no blame. (Doubles as the 500 tone.)
*/
export default function NotFound() {
  return (
    <section className="bg-paper">
      <div className="container-ywyw flex min-h-[calc(100vh-5rem)] items-center py-16 md:py-24">
        <div className="grid w-full items-center gap-12 md:grid-cols-2 md:gap-16">
          <Reveal className="flex flex-col items-start gap-5">
            <span className="eyebrow">Page not found</span>
            <h1 className="font-display text-h1 font-500 leading-[1.06] md:text-[3.5rem]">
              We couldn't find that page — but you're not lost.
            </h1>
            <p className="measure text-lead text-muted">
              The link may have moved or been mistyped. Let's get you back to something useful. A free webinar is
              always a calm place to land.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button to="/" size="lg" iconLeft="home">
                Back to home
              </Button>
              <Button to="/webinars" variant="outline" size="lg" icon="arrowRight">
                Browse free webinars
              </Button>
            </div>
            <p className="flex items-center gap-2 text-small text-bark-600">
              <Icon name="info" size={16} className="text-info" />
              Need a hand? <a href="mailto:hello@ywyw.us" className="font-700 text-primary hover:text-primary-hover">hello@ywyw.us</a>
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative">
              <Img {...IMG.homeWarm} caption="a calm place to land" className="aspect-square w-full" shadow="shadow-warm-xl" rounded="rounded-xl" scrim />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="font-display text-[6rem] font-500 leading-none text-cream-50 drop-shadow-[0_2px_12px_rgba(40,26,12,.5)] md:text-[8rem]">404</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
