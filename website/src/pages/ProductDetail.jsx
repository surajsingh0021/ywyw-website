import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Section from "../components/ui/Section";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Icon from "../components/ui/Icon";
import IconTile from "../components/ui/IconTile";
import Img from "../components/ui/Img";
import Card from "../components/ui/Card";
import Reveal from "../components/motion/Reveal";
import CheckoutModal from "../components/common/CheckoutModal";
import CtaBand from "../components/common/CtaBand";
import PriceCard from "../components/common/PriceCard";
import { getPath, getProduct, products } from "../data/products";
import { estateTopics } from "../data/content";
import { IMG } from "../data/images";
import NotFound from "./NotFound";

/*
  Product detail — one package, explained fully, with a direct (mock) Buy action.
  Editorial two-column, warm photo, includes-list, and the learning path that pairs
  with it. Buying is self-selected; a webinar or free intro chat sits beside the price.
*/
export default function ProductDetail() {
  const { productId } = useParams();
  const [checkout, setCheckout] = useState(false);
  const product = getProduct(productId);
  if (!product) return <NotFound />;

  const path = getPath(product.pathId);
  const topic = estateTopics.find((t) => t.id === product.topicId);
  const others = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <>
      {/* Header / overview */}
      <section className="relative overflow-hidden border-b border-line bg-paper-alt">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-accent/[0.06] blur-3xl" />
        <div className="container-ywyw relative py-16 md:py-24">
          <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <Reveal className="flex flex-col items-start gap-5">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-small text-bark-600">
                <Link to="/products" className="font-700 text-primary hover:text-primary-hover">
                  Browse products
                </Link>
                <Icon name="chevronRight" size={14} />
                <span>{product.name}</span>
              </nav>
              <span className="eyebrow">A package families choose</span>
              <h1 className="font-display text-[2.5rem] font-500 leading-[1.06] tracking-[-0.015em] md:text-[3.25rem]">
                {product.name}
              </h1>
              <p className="measure text-lead text-bark-600">{product.summary}</p>

              <div className="flex flex-wrap items-center gap-3">
                <Badge tone="blue" icon="tag">One-time price</Badge>
                <Badge tone="green" icon="users">Guided session included</Badge>
              </div>

              {/* Price + actions */}
              <div className="mt-4 flex w-full flex-col gap-5 rounded-xl border border-line bg-surface p-6 shadow-warm-lg md:p-8">
                <div className="flex items-end justify-between gap-4">
                  <p className="flex flex-col">
                    <span className="font-display text-display font-500 leading-none text-ink">{product.priceDisplay}</span>
                    <span className="mt-2 text-small text-bark-600">one-time · guidance and completion session included</span>
                  </p>
                  <IconTile name={product.icon} tone="clay" size="lg" />
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button size="lg" icon="creditCard" onClick={() => setCheckout(true)}>
                    Buy this package
                  </Button>
                  <Button to="/webinars" variant="outline" size="lg">
                    Learn first — free webinar
                  </Button>
                </div>
                <p className="flex items-center gap-2 text-small text-bark-600">
                  <Icon name="shield" size={16} className="text-secondary" />
                  You choose; we never recommend a package to you personally. Questions? The intro chat is free.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="relative">
              <Img {...product.img} alt={product.img.alt} className="aspect-[4/5] w-full" shadow="shadow-warm-xl" rounded="rounded-xl" />
              <div aria-hidden="true" className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-xl border border-accent/30" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* What's inside + the pairing path */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal className="flex flex-col gap-6">
            <span className="eyebrow">What's inside</span>
            <h2 className="font-display text-h1 font-500 leading-[1.08]">
              Everything in the <mark className="clay-mark">{product.name}</mark>
            </h2>
            <ul className="flex flex-col gap-4">
              {product.includes.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0 text-secondary">
                    <Icon name="checkCircle" size={22} />
                  </span>
                  <span className="text-lead text-bark-700">{item}</span>
                </li>
              ))}
            </ul>
            <p className="flex items-center gap-2 text-small text-bark-600">
              <Icon name="shield" size={16} className="text-secondary" />
              Educational description, not advice. Documents are provided by our third-party partner.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-6">
            {path && (
              <Card className="flex flex-col gap-4">
                <span className="eyebrow eyebrow--plain">The learning path that pairs with this</span>
                <h3 className="font-display text-h3 font-500">{path.title}</h3>
                <p className="text-body text-bark-600">{path.blurb}</p>
                <ol className="flex flex-col gap-3 border-y border-line py-4">
                  <li className="flex items-center gap-3 text-body text-bark-700">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-small font-600 text-primary">1</span>
                    Read the calm explainers
                  </li>
                  <li className="flex items-center gap-3 text-body text-bark-700">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-small font-600 text-primary">2</span>
                    Hear it live in a free webinar
                  </li>
                  <li className="flex items-center gap-3 text-body text-bark-700">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 font-display text-small font-600 text-accent-deep">3</span>
                    Then this package, if it fits
                  </li>
                </ol>
                <Button to={`/estate-planning/path/${path.id}`} variant="outline" icon="arrowRight" fullWidth>
                  Start the learning path
                </Button>
              </Card>
            )}
            {topic && (
              <Card className="flex items-start gap-4">
                <IconTile name={topic.icon} tone="green" size="md" />
                <div className="flex flex-col gap-1">
                  <p className="text-small font-800 uppercase tracking-wide text-bark-600">Related explainer</p>
                  <p className="font-display text-h4 font-600">{topic.title}</p>
                  <Link to="/estate-planning" className="mt-1 inline-flex items-center gap-1.5 text-button font-700 text-primary hover:text-primary-hover">
                    Read it free <Icon name="arrowRight" size={16} />
                  </Link>
                </div>
              </Card>
            )}
          </Reveal>
        </div>
      </Section>

      {/* Other packages, quietly */}
      <Section tone="alt">
        <div className="flex flex-col gap-3">
          <span className="eyebrow">Also on the shelf</span>
          <h2 className="font-display text-h2 font-500">Other packages families look at</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {others.map((p) => (
            <PriceCard key={p.id} product={p} />
          ))}
        </div>
        <div className="mt-8">
          <Button to="/products" variant="ghost" icon="arrowRight">
            See all six packages
          </Button>
        </div>
      </Section>

      <CtaBand
        eyebrow="Take your time"
        title="Questions before you decide?"
        body="A free webinar or a free intro chat can answer most of them. The package will still be here after."
        secondary={{ to: "/myconsultation", label: "Book a free intro chat" }}
        image={IMG.conversation}
      />

      <CheckoutModal product={product} open={checkout} onClose={() => setCheckout(false)} />
    </>
  );
}
