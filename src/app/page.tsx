import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Gem,
  HandHeart,
  Leaf,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/motion/reveal";
import { NewsletterForm } from "@/components/site/newsletter-form";
import {
  categories,
  formatPrice,
  jewelleryImage,
  products,
  shippingThreshold,
} from "@/lib/products";

const featured = products.filter((product) => product.featured).slice(0, 4);
const heroProduct = products.find((product) => product.slug === "jhumka-earrings")!;

const assurances = [
  {
    icon: Truck,
    title: "Complimentary shipping",
    text: `On all orders over ${formatPrice(shippingThreshold)}`,
  },
  {
    icon: RotateCcw,
    title: "7-day returns",
    text: "Easy, no-fuss exchanges",
  },
  {
    icon: ShieldCheck,
    title: "6-month warranty",
    text: "Plating and repair cover",
  },
  {
    icon: Leaf,
    title: "Skin-safe, nickel-free",
    text: "Comfortable for daily wear",
  },
];

const promises = [
  {
    number: "01",
    icon: Gem,
    title: "Looks fine, wears easy",
    text: "18k gold-plated brass, American diamonds, kundan and faux pearls — skin-safe and nickel-free.",
  },
  {
    number: "02",
    icon: HandHeart,
    title: "Finished by hand",
    text: "Every piece is cast, plated and set by hand in our Jaipur studio. Small batches, checked one by one.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Care that continues",
    text: "A six-month plating warranty, easy re-plating and a care card with every order.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-sand/70 via-background to-background">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 pb-14 pt-12 sm:px-6 lg:min-h-[640px] lg:grid-cols-[1.02fr_1fr] lg:gap-16 lg:px-8 lg:py-20">
          <Reveal className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <p className="eyebrow">Artificial jewellery · Jaipur studio</p>
            </div>
            <h1 className="mt-6 font-display text-[2.7rem] font-light leading-[0.98] tracking-tight text-foreground sm:text-6xl lg:text-[4.4rem]">
              Gold-tone jewellery that
              <span className="italic text-gold"> outlives</span> the trend.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]">
              Kundan, American diamonds and hand-set crystals in gold-plated
              brass. Made to be worn every day, then layered for the next
              celebration.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/shop"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-primary px-7 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-ink"
              >
                Shop the collection
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-border bg-transparent px-7 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-foreground transition-colors hover:border-gold hover:text-gold"
              >
                Our story
              </Link>
            </div>

            <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-gold" />
                18k gold plating
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-gold" />
                Nickel-free & skin-safe
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-gold" />
                6-month warranty
              </li>
            </ul>
          </Reveal>

          <Reveal className="relative" delay={0.12}>
            <div className="relative mx-auto max-w-[34rem] lg:max-w-none">
              <div className="grid grid-cols-5 gap-3 sm:gap-4">
                <div className="relative col-span-3 aspect-[3/4] overflow-hidden rounded-md bg-sand">
                  <Image
                    src={jewelleryImage("earringsButterfly")}
                    alt="Gold-tone butterfly jhumka earrings with hand-set stones"
                    fill
                    priority
                    sizes="(max-width: 1024px) 62vw, 30vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[0.58rem] uppercase tracking-[0.2em] text-foreground backdrop-blur">
                    New in
                  </span>
                </div>

                <div className="col-span-2 flex flex-col gap-3 sm:gap-4">
                  <div className="relative min-h-0 flex-1 overflow-hidden rounded-md bg-sand">
                    <Image
                      src={jewelleryImage("bangleWrist")}
                      alt="Gold-plated bangles stacked on the wrist"
                      fill
                      priority
                      sizes="(max-width: 1024px) 40vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative min-h-0 flex-1 overflow-hidden rounded-md bg-sand">
                    <Image
                      src={jewelleryImage("necklaceMarket")}
                      alt="Handcrafted gold-tone necklaces from the studio collection"
                      fill
                      sizes="(max-width: 1024px) 40vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 left-4 right-4 flex items-center justify-between gap-4 rounded-md border border-border/70 bg-background/95 p-4 shadow-[0_24px_60px_-38px_rgba(40,30,20,0.7)] backdrop-blur sm:left-6 sm:right-auto sm:max-w-[19rem]">
                <div>
                  <p className="text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                    The signature
                  </p>
                  <p className="mt-1 font-display text-lg leading-tight">
                    {heroProduct.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    From {formatPrice(heroProduct.price)}
                  </p>
                </div>
                <Link
                  href={`/product/${heroProduct.slug}`}
                  aria-label={`View ${heroProduct.name}`}
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:bg-gold hover:text-white"
                >
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>

            <p className="mt-9 hidden justify-end pr-1 text-[0.6rem] uppercase tracking-[0.28em] text-muted-foreground sm:flex">
              Studio no. 01 — Jaipur
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Our services" className="border-b border-border">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-4 lg:px-8">
          {assurances.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <item.icon className="mt-0.5 size-5 shrink-0 text-gold" strokeWidth={1.4} />
              <div>
                <p className="text-sm font-medium leading-tight text-foreground">
                  {item.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-lg">
            <p className="eyebrow">Shop by category</p>
            <h2 className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl">
              Find your everyday sparkle
            </h2>
          </div>
          <Link
            href="/shop"
            className="luxury-link inline-flex items-center gap-2 self-start text-xs font-medium uppercase tracking-[0.18em] text-foreground sm:self-auto"
          >
            View everything
            <ArrowRight className="size-4 text-gold" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.06}>
            <Link
              href={`/shop?category=${category.id}`}
              className="group relative block overflow-hidden rounded-md bg-sand"
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={category.image}
                  alt={`${category.name} collection`}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className="font-display text-2xl font-light text-white">
                  {category.name}
                </h3>
                <p className="mt-1 hidden text-xs leading-relaxed text-white/75 sm:block">
                  {category.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white">
                  Explore
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-sand/40">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-lg">
              <p className="eyebrow">The most loved</p>
              <h2 className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl">
                Pieces that come back
              </h2>
            </div>
            <Link
              href="/shop"
              className="luxury-link inline-flex items-center gap-2 self-start text-xs font-medium uppercase tracking-[0.18em] text-foreground sm:self-auto"
            >
              Shop all pieces
              <ArrowRight className="size-4 text-gold" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {featured.map((product, index) => (
              <Reveal key={product.slug} delay={index * 0.05}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-sand sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src={jewelleryImage("meenakari")}
                alt="Hand-painted meenakari enamel work at the Jaipur studio"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 hidden w-44 rounded-md border border-border bg-background p-5 text-center shadow-[0_24px_60px_-40px_rgba(40,30,20,0.7)] sm:block lg:-right-6 lg:w-52">
              <p className="font-display text-4xl font-light text-gold">18k</p>
              <p className="mt-1 text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
                Gold plating · nickel-free
              </p>
            </div>
          </div>

          <div className="max-w-xl">
            <p className="eyebrow">Inside the studio</p>
            <h2 className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl">
              Designed and finished by hand in Jaipur
            </h2>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">
              Aahana began in a Jaipur studio with a simple idea: good jewellery
              should be affordable enough to wear every day and special enough
              to keep for the celebrations. We make pieces for weddings,
              festivals and every ordinary day in between.
            </p>

            <dl className="mt-8 border-t border-border">
              {promises.map((promise) => (
                <div
                  key={promise.number}
                  className="flex gap-4 border-b border-border py-5"
                >
                  <span className="font-display text-sm text-gold">
                    {promise.number}
                  </span>
                  <div>
                    <dt className="flex items-center gap-2 text-sm font-medium text-foreground">
                      <promise.icon className="size-4 text-gold" strokeWidth={1.5} />
                      {promise.title}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {promise.text}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            <Link
              href="/about"
              className="mt-8 inline-flex h-11 items-center gap-2 border-b border-foreground pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-foreground transition-colors hover:border-gold hover:text-gold"
            >
              Read our story
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="relative overflow-hidden">
        <div className="relative h-[420px] sm:h-[460px]">
          <Image
            src={jewelleryImage("bridalGold")}
            alt="Traditional Indian bridal gold jewellery arranged for a wedding"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/20" />
          <div className="absolute inset-0">
            <div className="mx-auto flex h-full w-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-md text-background">
                <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-gold-soft">
                  The festive edit
                </p>
                <h2 className="mt-4 font-display text-4xl font-light leading-[1.05] sm:text-5xl">
                  A little gold goes a long way.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-background/80">
                  Kundan, American diamonds and warm gold tones for the season
                  of celebration — pieces that work from morning puja to the last
                  dance of the night.
                </p>
                <Link
                  href="/shop"
                  className="mt-7 inline-flex h-12 items-center gap-2 rounded-sm bg-background px-7 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-gold hover:text-white"
                >
                  Discover the edit
                  <ArrowRight className="size-4" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink text-background">
        <Reveal className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-24">
          <div>
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-gold-soft">
              The Aahana letter
            </p>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight sm:text-5xl">
              First look, before anyone else.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-background/70">
              New pieces, styling notes and festive previews.
              One letter a month, no noise.
            </p>
          </div>
          <div className="lg:justify-self-end">
            <NewsletterForm tone="dark" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
