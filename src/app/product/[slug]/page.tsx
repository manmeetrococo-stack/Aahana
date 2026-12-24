import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product/product-gallery";
import { Reveal } from "@/components/motion/reveal";
import { ProductPurchase } from "@/components/product/product-purchase";
import {
  formatPrice,
  getCategory,
  getProduct,
  products,
  shippingThreshold,
} from "@/lib/products";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Piece not found" };

  return {
    title: product.name,
    description: product.description.slice(0, 155),
    openGraph: {
      title: `${product.name} · Aahana`,
      description: product.description.slice(0, 155),
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = products
    .filter((item) => item.slug !== product.slug)
    .sort((a, b) => {
      const aMatch = a.category === product.category ? 0 : 1;
      const bMatch = b.category === product.category ? 0 : 1;
      return aMatch - bMatch;
    })
    .slice(0, 4);

  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="transition-colors hover:text-foreground">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/shop" className="transition-colors hover:text-foreground">
                Collection
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={`/shop?category=${product.category}`}
                className="capitalize transition-colors hover:text-foreground"
              >
                {category?.name ?? product.category}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground" aria-current="page">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <ProductGallery product={product} />
          </Reveal>
          <ProductPurchase product={product} />
        </div>

        <Reveal className="mt-16 grid gap-8 border-t border-border pt-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:pt-14">
          <div className="max-w-sm">
            <p className="eyebrow">The details</p>
            <h2 className="mt-3 font-display text-3xl font-light leading-tight sm:text-4xl">
              Made to be worn
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Every Aahana piece arrives in a reusable pouch with a care card and
              GST invoice. Questions before you buy? Our Jaipur studio replies
              within one working day.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:text-gold"
            >
              Ask the studio
            </Link>
          </div>

          <Accordion type="single" collapsible defaultValue="details" className="w-full">
            <AccordionItem value="details">
              <AccordionTrigger className="text-left font-display text-xl">
                Product details
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {product.details.map((detail) => (
                    <li key={detail} className="flex gap-2.5">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-gold" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="materials">
              <AccordionTrigger className="text-left font-display text-xl">
                Materials & care
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Made from {product.materials}. Store separately in the pouch
                  provided, keep away from perfume, water and chlorine, and wipe
                  gently with the soft cloth included. Every piece is covered by
                  a 6-month plating warranty.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="shipping">
              <AccordionTrigger className="text-left font-display text-xl">
                Shipping & returns
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Complimentary shipping across India on orders over{" "}
                  {formatPrice(shippingThreshold)}. In-stock pieces leave our
                  Jaipur studio within 24–48 hours and arrive in 3–6 working days.
                  Returns are accepted within 7 days of delivery in original,
                  unworn condition; pierced earrings and engraved pieces are
                  final sale.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="sizing">
              <AccordionTrigger className="text-left font-display text-xl">
                Sizing & fit
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Most of our rings are adjustable free-size and fit Indian sizes
                  12–16. Where a size is offered, choose the larger one if you are
                  between sizes. Bracelets and chains have extenders unless marked
                  otherwise.{" "}
                  <Link href="/contact#sizes" className="underline underline-offset-2 hover:text-foreground">
                    Read the size guide
                  </Link>
                  .
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </Reveal>
      </section>

      <section className="relative mt-4 overflow-hidden border-y border-border bg-sand/50">
        <Reveal className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-16">
          <div className="relative aspect-[16/10] overflow-hidden rounded-md">
            <Image
              src={product.gallery[1]?.src ?? product.image}
              alt={`${product.name} in detail`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="max-w-md">
            <p className="eyebrow">From the studio</p>
            <p className="mt-4 font-display text-2xl font-light leading-snug text-foreground sm:text-3xl">
              “We sketch, cast, plate and set every stone by hand. Each piece is
              checked one at a time before it leaves the studio.”
            </p>
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              The Aahana studio · Jaipur
            </p>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-28 pt-16 sm:px-6 lg:px-8 lg:pb-20 lg:pt-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Pairs well with</p>
            <h2 className="mt-3 font-display text-3xl font-light sm:text-4xl">
              Complete the look
            </h2>
          </div>
          <Link
            href="/shop"
            className="luxury-link self-start text-xs font-medium uppercase tracking-[0.18em] text-foreground sm:self-auto"
          >
            Shop all pieces
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {related.map((item, index) => (
            <Reveal key={item.slug} delay={(index % 4) * 0.05}>
              <ProductCard product={item} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
