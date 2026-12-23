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
import { NewsletterForm } from "@/components/site/newsletter-form";
import {
  categories,
  formatPrice,
  jewelleryImage,
  products,
  shippingThreshold,
} from "@/lib/products";

const featured = products.filter((product) => product.featured).slice(0, 4);
const heroProduct = products.find((product) => product.slug === "meera-solitaire-halo-ring")!;

const assurances = [
  {
    icon: Truck,
    title: "Complimentary shipping",
    text: `On all orders over ${formatPrice(shippingThreshold)}`,
  },
  {
    icon: RotateCcw,
    title: "30-day returns",
    text: "Wear it, live in it, be sure",
  },
  {
    icon: ShieldCheck,
    title: "Lifetime care",
    text: "Cleaning, repairs and resetting",
  },
  {
    icon: Leaf,
    title: "BIS-hallmarked gold",
    text: "22k gold, assay certified",
  },
];

const promises = [
  {
    number: "01",
    icon: Gem,
    title: "Materials worth keeping",
    text: "BIS-hallmarked 22k gold, kundan, polki and freshwater pearls chosen for craft, not marketing.",
  },
  {
    number: "02",
    icon: HandHeart,
    title: "Made by hand, slowly",
    text: "Every setting is finished at the bench in our Jaipur haveli. Small batches, no shortcuts.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Care that continues",
    text: "Free lifetime cleaning and repairs, plus resetting when you want a piece to feel new again.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-sand/70 via-background to-background">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 pb-14 pt-12 sm:px-6 lg:min-h-[640px] lg:grid-cols-[1.02fr_1fr] lg:gap-16 lg:px-8 lg:py-20">
          <div className="animate-rise max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <p className="eyebrow">Fine jewellery · Jaipur atelier</p>
            </div>
            <h1 className="mt-6 font-display text-[2.7rem] font-light leading-[0.98] tracking-tight text-foreground sm:text-6xl lg:text-[4.4rem]">
              Jewellery that
              <span className="italic text-gold"> outlives</span> the moment.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]">
              Kundan, polki and hand-set diamonds in BIS-hallmarked gold.
              Made to be worn every day, then passed to the next generation.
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
                BIS-hallmarked 22k gold
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-gold" />
                Handcrafted in Jaipur
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-gold" />
                Lifetime care
              </li>
            </ul>
          </div>

          <div className="relative animate-rise [animation-delay:120ms]">
            <div className="relative overflow-hidden rounded-md bg-sand">
              <div className="relative aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
                <Image
                  src={jewelleryImage("bridePortrait")}
                  alt="An Indian bride wearing traditional gold and kundan bridal jewellery"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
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

            <p className="mt-9 hidden justify-end pr-1 text-[0.6rem] uppercase tracking-[0.28em] text-muted-foreground sm:flex">
              Atelier no. 01 — Jaipur
            </p>
          </div>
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
              Find your everyday heirloom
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
          {categories.map((category) => (
            <Link
              key={category.id}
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
            {featured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-sand sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src={jewelleryImage("meenakari")}
                alt="Hand-painted meenakari enamel work at the Jaipur atelier"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 hidden w-44 rounded-md border border-border bg-background p-5 text-center shadow-[0_24px_60px_-40px_rgba(40,30,20,0.7)] sm:block lg:-right-6 lg:w-52">
              <p className="font-display text-4xl font-light text-gold">22k</p>
              <p className="mt-1 text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
                BIS-hallmarked, responsibly sourced
              </p>
            </div>
          </div>

          <div className="max-w-xl">
            <p className="eyebrow">Inside the haveli</p>
            <h2 className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl">
              Made slowly, by hand, in Jaipur
            </h2>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">
              Aahana began in a Jaipur haveli with a simple idea: fine jewellery
              should be worn, not locked away. We make pieces for weddings,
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
        </div>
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
              <div className="max-w-md text-background">
                <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-gold-soft">
                  The festive edit
                </p>
                <h2 className="mt-4 font-display text-4xl font-light leading-[1.05] sm:text-5xl">
                  A little gold goes a long way.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-background/80">
                  Kundan, polki and quiet gold for the season of celebration —
                  pieces that work from morning puja to the last dance of the night.
                </p>
                <Link
                  href="/shop"
                  className="mt-7 inline-flex h-12 items-center gap-2 rounded-sm bg-background px-7 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-gold hover:text-white"
                >
                  Discover the edit
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink text-background">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-24">
          <div>
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-gold-soft">
              The Aahana letter
            </p>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight sm:text-5xl">
              First look, before anyone else.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-background/70">
              New pieces, atelier notes and private festive previews.
              One letter a month, no noise.
            </p>
          </div>
          <div className="lg:justify-self-end">
            <NewsletterForm tone="dark" />
          </div>
        </div>
      </section>
    </>
  );
}
