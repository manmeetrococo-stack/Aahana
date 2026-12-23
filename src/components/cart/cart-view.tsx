"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, LockKeyhole, Minus, Plus, ShoppingBag, Trash2, RotateCcw } from "lucide-react";
import { toast } from "sonner";

import { useCart } from "@/components/cart/cart-provider";
import { ProductCard } from "@/components/product-card";
import {
  formatPrice,
  products,
  shippingFee,
  shippingThreshold,
} from "@/lib/products";

export function CartView() {
  const router = useRouter();
  const { lines, subtotal, count, hydrated, updateQuantity, removeItem, addItem } =
    useCart();

  if (!hydrated) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="h-8 w-40 animate-pulse rounded bg-secondary" />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-6">
            {[0, 1].map((item) => (
              <div key={item} className="flex gap-4">
                <div className="size-24 animate-pulse rounded-sm bg-secondary sm:size-32" />
                <div className="flex-1 space-y-3 py-2">
                  <div className="h-4 w-1/3 animate-pulse rounded bg-secondary" />
                  <div className="h-3 w-1/4 animate-pulse rounded bg-secondary" />
                  <div className="h-8 w-24 animate-pulse rounded bg-secondary" />
                </div>
              </div>
            ))}
          </div>
          <div className="h-64 animate-pulse rounded-md bg-secondary" />
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    const suggestions = products.filter((product) => product.featured).slice(0, 4);
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-border bg-sand/40 px-6 py-16 text-center sm:py-20">
          <span className="flex size-16 items-center justify-center rounded-full bg-background text-gold shadow-sm">
            <ShoppingBag className="size-7" strokeWidth={1.3} />
          </span>
          <h2 className="mt-6 font-display text-3xl font-light sm:text-4xl">
            Your bag is empty
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Start with a piece you will reach for daily — our most loved are a
            good place to begin.
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-flex h-12 items-center gap-2 rounded-sm bg-primary px-7 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-ink"
          >
            Shop the collection
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-16">
          <h2 className="font-display text-3xl font-light">Most loved</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {suggestions.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const shipping = subtotal >= shippingThreshold ? 0 : shippingFee;
  const total = subtotal + shipping;

  function handleRemove(slug: string, name: string, size?: string, quantity = 1) {
    const product = products.find((item) => item.slug === slug);
    removeItem(slug, size);
    toast(`${name} removed`, {
      description: "Changed your mind? You can add it back.",
      action: product
        ? {
            label: "Undo",
            onClick: () => addItem(product, quantity, size),
          }
        : undefined,
    });
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Your selection</p>
          <h1 className="mt-2 font-display text-4xl font-light sm:text-5xl">
            Your bag
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          {count} {count === 1 ? "piece" : "pieces"}
        </p>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        <div>
          <ul className="divide-y divide-border border-y border-border">
            {lines.map((line) => (
              <li
                key={`${line.slug}-${line.size ?? ""}`}
                className="flex gap-4 py-5 sm:gap-6"
              >
                <Link
                  href={`/product/${line.slug}`}
                  className="relative size-24 shrink-0 overflow-hidden rounded-sm bg-sand sm:size-32"
                >
                  <Image
                    src={line.product.image}
                    alt={line.product.name}
                    fill
                    sizes="128px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={`/product/${line.slug}`}
                        className="font-display text-xl leading-tight text-foreground transition-colors hover:text-gold sm:text-2xl"
                      >
                        {line.product.name}
                      </Link>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                        {line.product.category}
                        {line.size ? ` · Size ${line.size}` : ""}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm tabular-nums text-foreground">
                      {formatPrice(line.lineTotal)}
                    </p>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                    <div className="inline-flex items-center rounded-sm border border-border">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(line.slug, line.quantity - 1, line.size)
                        }
                        aria-label={`Decrease quantity of ${line.product.name}`}
                        className="flex size-9 items-center justify-center text-foreground transition-colors hover:bg-secondary"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span
                        aria-live="polite"
                        className="w-9 text-center text-sm tabular-nums"
                      >
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(line.slug, line.quantity + 1, line.size)
                        }
                        disabled={line.quantity >= 10}
                        aria-label={`Increase quantity of ${line.product.name}`}
                        className="flex size-9 items-center justify-center text-foreground transition-colors hover:bg-secondary disabled:opacity-40"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleRemove(
                          line.slug,
                          line.product.name,
                          line.size,
                          line.quantity
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/shop"
              className="luxury-link inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-foreground"
            >
              <ArrowRight className="size-4 rotate-180 text-gold" />
              Continue shopping
            </Link>
            <button
              type="button"
              onClick={() => router.push("/checkout")}
              className="inline-flex h-12 items-center gap-2 rounded-sm bg-primary px-7 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-ink lg:hidden"
            >
              Checkout
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <aside className="h-fit rounded-md border border-border bg-card p-6 lg:sticky lg:top-28">
          <h2 className="font-display text-2xl font-light">Order summary</h2>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd className="tabular-nums">
                {shipping === 0 ? (
                  <span className="text-emerald-700">Complimentary</span>
                ) : (
                  formatPrice(shipping)
                )}
              </dd>
            </div>
            {shipping > 0 && (
              <p className="rounded-sm bg-sand px-3 py-2 text-xs text-muted-foreground">
                Add {formatPrice(shippingThreshold - subtotal)} more for free
                shipping.
              </p>
            )}
            <div className="flex justify-between gap-4 border-t border-border pt-3 text-base">
              <dt className="font-medium">Total</dt>
              <dd className="font-medium tabular-nums">{formatPrice(total)}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => router.push("/checkout")}
            className="mt-6 hidden h-12 w-full items-center justify-center gap-2 rounded-sm bg-primary px-6 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-ink lg:flex"
          >
            Proceed to checkout
            <ArrowRight className="size-4" />
          </button>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-[0.68rem] text-muted-foreground">
            <LockKeyhole className="size-3.5 text-gold" strokeWidth={1.6} />
            Secure checkout · Encrypted in transit
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-border pt-5 text-xs text-muted-foreground">
            <li className="flex items-center gap-2">
              <RotateCcw className="size-3.5 text-gold" strokeWidth={1.5} />
              30-day returns, no questions asked
            </li>
            <li className="flex items-center gap-2">
              <LockKeyhole className="size-3.5 text-gold" strokeWidth={1.5} />
              Insured delivery across India
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
