import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:py-32">
      <p className="eyebrow">404 — Off the bench</p>
      <h1 className="mt-4 font-display text-5xl font-light leading-tight sm:text-6xl">
        This piece isn&apos;t here.
      </h1>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
        The page may have moved, or the piece may have found its person. Explore
        the collection instead.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/shop"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-primary px-7 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-ink"
        >
          Shop the collection
          <ArrowRight className="size-4" />
        </Link>
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center rounded-sm border border-border px-7 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:border-gold hover:text-gold"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
