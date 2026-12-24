"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

import type { Product, ProductImage } from "@/lib/products";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function ProductGallery({ product }: { product: Product }) {
  const images: ProductImage[] =
    product.gallery.length > 0
      ? product.gallery
      : [{ src: product.image, label: "Front", alt: product.name }];

  const [active, setActive] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const touchStart = useRef<number | null>(null);

  const go = useCallback(
    (direction: number) => {
      setActive((index) => (index + direction + images.length) % images.length);
    },
    [images.length]
  );

  useEffect(() => {
    setActive(0);
  }, [product.slug]);

  const current = images[active];
  const count = images.length;

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
  }

  function handleTouchStart(event: React.TouchEvent) {
    touchStart.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: React.TouchEvent) {
    if (touchStart.current === null) return;
    const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStart.current;
    if (Math.abs(delta) > 42) go(delta > 0 ? -1 : 1);
    touchStart.current = null;
  }

  return (
    <div className="flex flex-col gap-3">
      <div
        className="group relative overflow-hidden rounded-md bg-sand"
        role="group"
        aria-roledescription="carousel"
        aria-label={`${product.name} gallery`}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={current.src}
              initial={reduceMotion ? false : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.01 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                priority={active === 0}
                sizes="(max-width: 1024px) 100vw, 45vw"
                quality={90}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label={`Open larger image of ${product.name}`}
          className="absolute inset-0 cursor-zoom-in"
        />

        {product.badge && (
          <span className="pointer-events-none absolute left-4 top-4 rounded-sm bg-background/95 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-foreground shadow-sm">
            {product.badge}
          </span>
        )}

        <span className="pointer-events-none absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm backdrop-blur transition-colors group-hover:bg-background">
          <Expand className="size-4" strokeWidth={1.5} />
        </span>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 shadow-sm backdrop-blur transition-all duration-300 hover:bg-background focus-visible:opacity-100 group-hover:opacity-100 max-sm:opacity-100"
            >
              <ChevronLeft className="size-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 shadow-sm backdrop-blur transition-all duration-300 hover:bg-background focus-visible:opacity-100 group-hover:opacity-100 max-sm:opacity-100"
            >
              <ChevronRight className="size-5" strokeWidth={1.5} />
            </button>

            <span className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-ink/70 px-3 py-1 text-[0.62rem] font-medium tabular-nums tracking-[0.12em] text-white backdrop-blur">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(count).padStart(2, "0")}
            </span>
          </>
        )}

        <motion.span
          key={current.label}
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-background/85 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-foreground shadow-sm backdrop-blur"
        >
          {current.label}
        </motion.span>
      </div>

      {count > 1 && (
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {images.map((image, index) => {
            const isActive = active === index;
            return (
              <button
                key={`${image.src}-${index}`}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show image ${index + 1} of ${count}: ${image.label}`}
                aria-pressed={isActive}
                className="group/thumb text-left transition-transform duration-200 active:scale-95"
              >
                <span
                  className={cn(
                    "relative block aspect-square overflow-hidden rounded-sm border bg-sand transition-colors",
                    isActive
                      ? "border-gold ring-1 ring-gold"
                      : "border-border/70 hover:border-gold/60"
                  )}
                >
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="140px"
                    quality={80}
                    className={cn(
                      "object-cover transition-opacity duration-300",
                      isActive
                        ? "opacity-100"
                        : "opacity-80 group-hover/thumb:opacity-100"
                    )}
                  />
                </span>
                <span
                  className={cn(
                    "mt-1.5 block truncate text-[0.58rem] uppercase tracking-[0.14em] transition-colors",
                    isActive ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {image.label}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent
          showCloseButton={false}
          onKeyDown={handleKeyDown}
          className="max-w-[min(96vw,70rem)] gap-0 border-none bg-ink p-0 text-background shadow-2xl sm:max-w-[min(96vw,70rem)]"
        >
          <DialogTitle className="sr-only">{product.name} gallery</DialogTitle>
          <DialogDescription className="sr-only">
            Enlarged photography of the {product.name}.
          </DialogDescription>

          <div className="relative flex min-h-0 flex-col">
            <div className="relative aspect-[4/5] w-full sm:aspect-[16/11]">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="96vw"
                quality={95}
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="truncate font-display text-lg font-light text-background">
                  {product.name}
                </p>
                <p className="text-[0.62rem] uppercase tracking-[0.18em] text-background/60">
                  {current.label}
                </p>
              </div>
              <span className="shrink-0 text-[0.66rem] tabular-nums tracking-[0.14em] text-background/70">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")}
              </span>
            </div>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous image"
                  className="absolute left-3 top-[calc(50%-2rem)] flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next image"
                  className="absolute right-3 top-[calc(50%-2rem)] flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20"
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close larger image"
              className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              <X className="size-5" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
