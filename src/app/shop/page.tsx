import type { Metadata } from "next";
import Link from "next/link";

import { ShopClient } from "@/components/shop/shop-client";

export const metadata: Metadata = {
  title: "The collection",
  description:
    "Shop gold-plated Indian artificial jewellery — American diamond rings, kundan sets, mangalsutra, jhumka earrings and bangles.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <section className="border-b border-border bg-gradient-to-b from-sand/60 to-background">
        <div className="mx-auto w-full max-w-7xl px-4 pb-12 pt-8 sm:px-6 lg:px-8 lg:pb-16 lg:pt-10">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground" aria-current="page">
                Collection
              </li>
            </ol>
          </nav>

          <div className="mt-8 max-w-2xl">
            <p className="eyebrow">The collection</p>
            <h1 className="mt-3 font-display text-5xl font-light leading-[1.02] sm:text-6xl">
              Pieces to live in
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              Every piece is designed and finished in our Jaipur studio in
              gold-plated brass, kundan and American diamonds. Choose a category,
              or browse everything we make.
            </p>
          </div>
        </div>
      </section>

      <ShopClient
        key={`${params.category ?? "all"}-${params.q ?? ""}`}
        initialCategory={params.category ?? null}
        initialQuery={typeof params.q === "string" ? params.q : ""}
      />
    </>
  );
}
