import Link from "next/link";
import { Instagram, LockKeyhole, Mail, MapPin, Phone } from "lucide-react";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All pieces" },
      { href: "/shop?category=rings", label: "Rings" },
      { href: "/shop?category=necklaces", label: "Necklaces" },
      { href: "/shop?category=earrings", label: "Earrings" },
      { href: "/shop?category=bracelets", label: "Bracelets" },
    ],
  },
  {
    title: "Atelier",
    links: [
      { href: "/about", label: "Our story" },
      { href: "/about#craft", label: "Craft & materials" },
      { href: "/about#care", label: "Care guide" },
      { href: "/contact", label: "Book a consultation" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/contact", label: "Contact us" },
      { href: "/contact#shipping", label: "Shipping & returns" },
      { href: "/contact#sizes", label: "Size guide" },
      { href: "/cart", label: "Your cart" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-sand/60">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-display text-2xl tracking-[0.34em] text-foreground"
              aria-label="Aurélie — home"
            >
              AURÉLIE
            </Link>
            <p className="mt-5 font-display text-xl leading-snug text-foreground/90">
              Fine jewellery, made slowly and worn for decades.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Hand-finished in our Paris atelier with recycled gold and
              responsibly sourced stones.
            </p>

            <div className="mt-7 space-y-3 text-sm text-muted-foreground">
              <a
                href="mailto:care@aurelie.com"
                className="flex items-center gap-3 transition-colors hover:text-foreground"
              >
                <Mail className="size-4 text-gold" strokeWidth={1.5} />
                care@aurelie.com
              </a>
              <a
                href="tel:+14155550142"
                className="flex items-center gap-3 transition-colors hover:text-foreground"
              >
                <Phone className="size-4 text-gold" strokeWidth={1.5} />
                +1 (415) 555-0142
              </a>
              <p className="flex items-center gap-3">
                <MapPin className="size-4 shrink-0 text-gold" strokeWidth={1.5} />
                12 Rue de Sévigné, 75004 Paris
              </p>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-foreground"
              >
                <Instagram className="size-4 text-gold" strokeWidth={1.5} />
                @aurelie.atelier
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-foreground">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Aurélie Atelier. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <LockKeyhole className="size-3.5 text-gold" strokeWidth={1.6} />
              Secure checkout
            </span>
            <div className="flex items-center gap-2">
              {["Visa", "Mastercard", "Amex", "PayPal"].map((method) => (
                <span
                  key={method}
                  className="rounded-sm border border-border bg-background px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
