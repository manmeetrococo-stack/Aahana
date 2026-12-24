"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Check,
  LockKeyhole,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

import { useCart } from "@/components/cart/cart-provider";
import { formatPrice, shippingThreshold, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductPurchase({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [size, setSize] = useState(product.sizes?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(product, quantity, size);
    setAdded(true);
    toast.success(`${product.name} added to your bag`, {
      description: size ? `Size ${size} · Quantity ${quantity}` : `Quantity ${quantity}`,
      action: {
        label: "View bag",
        onClick: () => router.push("/cart"),
      },
    });
    window.setTimeout(() => setAdded(false), 2200);
  }

  const total = product.price * quantity;

  return (
    <>
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="text-[0.65rem] uppercase tracking-[0.24em] text-gold">
        {product.category}
      </p>
      <h1 className="mt-2 font-display text-4xl font-light leading-[1.05] text-foreground sm:text-5xl">
        {product.name}
      </h1>

      <div className="mt-4 flex flex-wrap items-baseline gap-3">
        <span className="text-xl tabular-nums text-foreground">
          {formatPrice(product.price)}
        </span>
        {product.compareAt && (
          <span className="text-sm tabular-nums text-muted-foreground line-through">
            {formatPrice(product.compareAt)}
          </span>
        )}
        <span className="flex items-center gap-1.5 text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-emerald-600" />
          In stock
        </span>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
        {product.description}
      </p>

      {product.sizes && (
        <div className="mt-7">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground">
              Size
            </p>
            <Link
              href="/contact#sizes"
              className="luxury-link text-xs text-muted-foreground hover:text-foreground"
            >
              Size guide
            </Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSize(option)}
                aria-pressed={size === option}
                aria-label={`Size ${option}`}
                className={cn(
                  "flex size-11 items-center justify-center rounded-sm border text-sm transition-colors",
                  size === option
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-transparent text-foreground hover:border-gold"
                )}
              >
                {option}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Not sure of your size? Our studio is happy to help —{" "}
            <Link href="/contact" className="underline underline-offset-2 hover:text-foreground">
              ask us
            </Link>
            .
          </p>
        </div>
      )}

      <div className="mt-7">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground">
          Quantity
        </p>
        <div className="mt-3 inline-flex items-center rounded-sm border border-border">
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
            className="flex size-11 items-center justify-center text-foreground transition-colors hover:bg-secondary disabled:opacity-40"
          >
            <Minus className="size-4" />
          </button>
          <span
            aria-live="polite"
            className="w-11 text-center text-sm tabular-nums text-foreground"
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.min(10, value + 1))}
            disabled={quantity >= 10}
            aria-label="Increase quantity"
            className="flex size-11 items-center justify-center text-foreground transition-colors hover:bg-secondary disabled:opacity-40"
          >
            <Plus className="size-4" />
          </button>
        </div>
      </div>

      <motion.button
        type="button"
        onClick={handleAdd}
        whileTap={{ scale: 0.985 }}
        className={cn(
          "mt-7 flex h-13 min-h-12 w-full items-center justify-center gap-2 rounded-sm px-6 text-[0.72rem] font-semibold uppercase tracking-[0.2em] transition-colors",
          added
            ? "bg-emerald-700 text-white"
            : "bg-primary text-primary-foreground hover:bg-ink"
        )}
      >
        {added ? (
          <>
            <Check className="size-4" />
            Added to bag
          </>
        ) : (
          <>
            Add to bag — {formatPrice(total)}
          </>
        )}
      </motion.button>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-[0.68rem] text-muted-foreground">
        <LockKeyhole className="size-3.5 text-gold" strokeWidth={1.6} />
        Secure checkout · Free shipping over {formatPrice(shippingThreshold)}
      </p>

      <ul className="mt-7 grid gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:grid-cols-3">
        <li className="flex items-start gap-2">
          <Truck className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} />
          <span>Ships in 24–48 hrs</span>
        </li>
        <li className="flex items-start gap-2">
          <RotateCcw className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} />
          <span>7-day returns</span>
        </li>
        <li className="flex items-start gap-2">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} />
          <span>6-month plating warranty</span>
        </li>
      </ul>
    </motion.div>

    <motion.div
      role="region"
      aria-label="Quick add to bag"
      initial={{ y: 90 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pb-[calc(0.65rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_40px_-30px_rgba(40,30,20,0.7)] backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto flex w-full max-w-3xl items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.7rem] text-muted-foreground">
            {product.name}
            {size ? ` · Size ${size}` : ""}
          </p>
          <p className="text-sm font-medium tabular-nums text-foreground">
            {formatPrice(total)}
          </p>
        </div>
        <motion.button
          type="button"
          onClick={handleAdd}
          whileTap={{ scale: 0.96 }}
          className={cn(
            "flex h-11 shrink-0 items-center justify-center gap-2 rounded-sm px-5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition-colors",
            added ? "bg-emerald-700 text-white" : "bg-primary text-primary-foreground"
          )}
        >
          {added ? (
            <>
              <Check className="size-4" />
              Added
            </>
          ) : (
            "Add to bag"
          )}
        </motion.button>
      </div>
    </motion.div>
    </>
  );
}
