import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Images } from "lucide-react";

import { formatPrice, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  priority = false,
  className,
}: {
  product: Product;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className={cn("group block transition-transform duration-500 ease-out hover:-translate-y-1 active:scale-[0.99]", className)}
      aria-label={`${product.name}, ${formatPrice(product.price)}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-sand">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {product.gallery[1] && (
          <Image
            src={product.gallery[1].src}
            alt={product.gallery[1].alt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-sm bg-background/95 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-foreground shadow-sm">
            {product.badge}
          </span>
        )}

        {product.compareAt && (
          <span className="absolute right-3 top-3 rounded-sm bg-gold px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-white">
            Save {formatPrice(product.compareAt - product.price)}
          </span>
        )}

        {product.gallery.length > 1 && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-2.5 py-1 text-[0.58rem] font-medium uppercase tracking-[0.12em] text-foreground shadow-sm backdrop-blur">
            <Images className="size-3" strokeWidth={1.6} />
            {product.gallery.length}
          </span>
        )}

        <span className="absolute bottom-3 right-3 flex size-10 translate-y-2 items-center justify-center rounded-full bg-background/95 text-foreground opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-4" strokeWidth={1.5} />
        </span>
      </div>

      <div className="mt-4 space-y-1">
        <p className="text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
          {product.category}
        </p>
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl leading-tight text-foreground transition-colors group-hover:text-gold">
            {product.name}
          </h3>
          <div className="text-right">
            <span className="text-sm tabular-nums text-foreground">
              {formatPrice(product.price)}
            </span>
            {product.compareAt && (
              <span className="ml-2 text-xs tabular-nums text-muted-foreground line-through">
                {formatPrice(product.compareAt)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
