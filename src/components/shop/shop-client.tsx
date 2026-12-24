"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/motion/reveal";
import { categories, products, type CategoryId } from "@/lib/products";
import { cn } from "@/lib/utils";

type SortOption = "featured" | "price-asc" | "price-desc" | "name";

const sortLabels: Record<SortOption, string> = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  name: "Name: A–Z",
};

const validCategory = (value: string | null): CategoryId | "all" => {
  if (!value) return "all";
  return categories.some((category) => category.id === value)
    ? (value as CategoryId)
    : "all";
};

export function ShopClient({
  initialCategory,
  initialQuery = "",
}: {
  initialCategory?: string | null;
  initialQuery?: string;
}) {
  const [category, setCategory] = useState<CategoryId | "all">(
    validCategory(initialCategory ?? null)
  );
  const [sort, setSort] = useState<SortOption>("featured");
  const [query, setQuery] = useState(initialQuery);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const result = products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      const matchesQuery =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.category.includes(term) ||
        product.materials.toLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    });

    return [...result].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      }
    });
  }, [category, sort, query]);

  const activeFilters = (category !== "all" ? 1 : 0) + (query.trim() ? 1 : 0);

  function clearFilters() {
    setCategory("all");
    setQuery("");
  }

  return (
    <div>
      <div className="border-y border-border bg-background/70">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            <button
              type="button"
              onClick={() => setCategory("all")}
              aria-pressed={category === "all"}
              className={cn(
                "h-9 shrink-0 rounded-full border px-4 text-[0.72rem] font-medium uppercase tracking-[0.14em] transition-colors",
                category === "all"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-transparent text-foreground hover:border-gold hover:text-gold"
              )}
            >
              All
            </button>
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                aria-pressed={category === item.id}
                className={cn(
                  "h-9 shrink-0 rounded-full border px-4 text-[0.72rem] font-medium uppercase tracking-[0.14em] transition-colors",
                  category === item.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-transparent text-foreground hover:border-gold hover:text-gold"
                )}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label htmlFor="shop-search" className="sr-only">
              Search the collection
            </label>
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search pieces"
              className="h-9 w-full rounded-sm border border-border bg-background px-3 text-base text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-gold sm:w-48 sm:text-sm"
            />
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />
              <label htmlFor="shop-sort" className="sr-only">
                Sort pieces
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortOption)}
                className="h-9 flex-1 rounded-sm border border-border bg-background px-2.5 text-base text-foreground outline-none transition-colors focus:border-gold sm:flex-none sm:text-sm"
              >
                {(Object.keys(sortLabels) as SortOption[]).map((option) => (
                  <option key={option} value={option}>
                    {sortLabels[option]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
            {category !== "all" && (
              <span className="text-foreground"> · {categories.find((c) => c.id === category)?.name}</span>
            )}
          </p>
          {activeFilters > 0 && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-3.5" />
              Clear filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-md border border-dashed border-border bg-sand/40 px-6 py-20 text-center">
            <p className="font-display text-3xl font-light">Nothing here yet</p>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              No pieces match those filters. Try a different category or clear
              your search to see the full collection.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 inline-flex h-11 items-center justify-center rounded-sm bg-primary px-6 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-ink"
            >
              Show all pieces
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((product, index) => (
              <Reveal key={product.slug} delay={(index % 4) * 0.05}>
                <ProductCard product={product} priority={index < 4} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
