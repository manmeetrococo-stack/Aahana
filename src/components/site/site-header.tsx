"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Menu, Search, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";

import { useCart } from "@/components/cart/cart-provider";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { products, formatPrice, shippingThreshold } from "@/lib/products";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop?category=rings", label: "Rings" },
  { href: "/shop?category=necklaces", label: "Necklaces" },
  { href: "/shop?category=earrings", label: "Earrings" },
  { href: "/shop?category=bracelets", label: "Bracelets" },
  { href: "/about", label: "Our story" },
];

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Aahana — home"
      className="font-display text-2xl leading-none tracking-[0.34em] text-foreground transition-opacity hover:opacity-80"
    >
      AAHANA
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, hydrated } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return products.filter((product) => product.featured).slice(0, 4);
    return products
      .filter(
        (product) =>
          product.name.toLowerCase().includes(term) ||
          product.category.includes(term) ||
          product.materials.toLowerCase().includes(term)
      )
      .slice(0, 6);
  }, [query]);

  function submitSearch(event: React.FormEvent) {
    event.preventDefault();
    const term = query.trim();
    setSearchOpen(false);
    router.push(term ? `/shop?q=${encodeURIComponent(term)}` : "/shop");
  }

  return (
    <>
      <div className="bg-ink px-4 py-2 text-center text-[0.68rem] uppercase tracking-[0.22em] text-background/90">
        Free shipping over {formatPrice(shippingThreshold)} · 6-month plating warranty
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md transition-shadow",
          scrolled && "shadow-[0_8px_30px_-24px_rgba(40,30,20,0.6)]"
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
          <div className="flex flex-1 items-center gap-2 lg:hidden">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger
                aria-label="Open menu"
                className="inline-flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary"
              >
                <Menu className="size-5" strokeWidth={1.5} />
              </SheetTrigger>
              <SheetContent side="left" className="w-[86%] max-w-sm p-0">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="flex h-full flex-col">
                  <div className="border-b border-border px-6 py-6">
                    <Logo onClick={() => setMenuOpen(false)} />
                  </div>
                  <nav className="flex-1 overflow-y-auto px-3 py-4">
                    <ul className="space-y-1">
                      {navLinks.map((link) => (
                        <li key={link.href}>
                          <SheetClose asChild>
                            <Link
                              href={link.href}
                              className="flex min-h-11 items-center justify-between rounded-md px-3 font-display text-2xl text-foreground transition-colors hover:bg-secondary"
                            >
                              {link.label}
                              <ArrowRight className="size-4 text-gold" />
                            </Link>
                          </SheetClose>
                        </li>
                      ))}
                      <li>
                        <SheetClose asChild>
                          <Link
                            href="/contact"
                            className="flex min-h-11 items-center justify-between rounded-md px-3 font-display text-2xl text-foreground transition-colors hover:bg-secondary"
                          >
                            Contact
                            <ArrowRight className="size-4 text-gold" />
                          </Link>
                        </SheetClose>
                      </li>
                    </ul>
                  </nav>
                  <div className="border-t border-border px-6 py-5 text-sm text-muted-foreground">
                    <p className="font-display text-lg text-foreground">
                      Everyday sparkle, made for you.
                    </p>
                    <p className="mt-1">Artificial jewellery, finished in Jaipur.</p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="flex flex-[2] justify-center lg:flex-1 lg:justify-start">
            <Logo />
          </div>

          <nav className="hidden flex-1 items-center justify-center lg:flex">
            <ul className="flex items-center gap-7 xl:gap-9">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="luxury-link text-[0.78rem] font-medium uppercase tracking-[0.16em] text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-1 items-center justify-end gap-1">
            <button
              type="button"
              aria-label="Search jewellery"
              onClick={() => setSearchOpen(true)}
              className="inline-flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary"
            >
              <Search className="size-[1.15rem]" strokeWidth={1.5} />
            </button>

            <Link
              href="/cart"
              aria-label={`Cart${count > 0 ? `, ${count} items` : ""}`}
              className="relative inline-flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary"
            >
              <ShoppingBag className="size-[1.15rem]" strokeWidth={1.5} />
              {hydrated && count > 0 && (
                <span className="absolute right-1.5 top-1.5 flex size-[1.15rem] items-center justify-center rounded-full bg-gold text-[0.62rem] font-semibold text-white">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </Link>
          </div>
        </div>
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gold"
        />
      </header>

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="top-[12%] max-w-2xl translate-y-0 gap-0 overflow-hidden p-0">
          <DialogTitle className="sr-only">Search jewellery</DialogTitle>
          <form onSubmit={submitSearch} className="border-b border-border p-4">
            <div className="flex items-center gap-3">
              <Search className="size-5 shrink-0 text-muted-foreground" strokeWidth={1.5} />
              <Input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search rings, jhumkas, mangalsutra…"
                aria-label="Search jewellery"
                className="h-11 border-0 bg-transparent px-0 text-base shadow-none focus-visible:ring-0"
              />
            </div>
          </form>

          <div className="max-h-[55vh] overflow-y-auto p-2">
            <p className="px-3 py-2 text-[0.68rem] uppercase tracking-[0.22em] text-muted-foreground">
              {query.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Most loved"}
            </p>
            {results.length === 0 ? (
              <div className="px-3 py-8 text-center text-sm text-muted-foreground">
                No pieces match “{query.trim()}”. Try a category like “rings”.
              </div>
            ) : (
              <ul>
                {results.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/product/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-4 rounded-md px-3 py-3 transition-colors hover:bg-secondary"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.image}
                        alt={product.name}
                        className="size-14 rounded-sm object-cover"
                        loading="lazy"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-display text-lg leading-tight">
                          {product.name}
                        </span>
                        <span className="block text-xs uppercase tracking-[0.16em] text-muted-foreground">
                          {product.category}
                        </span>
                      </span>
                      <span className="text-sm tabular-nums text-foreground">
                        {formatPrice(product.price)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
