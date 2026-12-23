"use client";

import Image from "next/image";
import { useState } from "react";

import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductGallery({ product }: { product: Product }) {
  const images = product.gallery.length > 0 ? product.gallery : [product.image];
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-sand">
        <Image
          src={images[active]}
          alt={`${product.name} — view ${active + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-sm bg-background/95 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-foreground shadow-sm">
            {product.badge}
          </span>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show image ${index + 1} of ${product.name}`}
              aria-pressed={active === index}
              className={cn(
                "relative aspect-square w-1/5 min-w-16 overflow-hidden rounded-sm border transition-colors",
                active === index
                  ? "border-gold ring-1 ring-gold"
                  : "border-transparent hover:border-border"
              )}
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
