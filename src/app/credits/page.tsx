import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";

import { imageCredits } from "@/lib/image-credits";

export const metadata: Metadata = {
  title: "Image credits",
  description:
    "Attribution and licensing for the artificial, fashion and traditional Indian jewellery photographs used on the Aahana demo site.",
};

export default function CreditsPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <p className="eyebrow">Attribution</p>
      <h1 className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl">
        Image credits
      </h1>
      <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        The photographs on this site show traditional, fashion and artificial
        Indian jewellery and are reproduced from Wikimedia Commons and the
        WordPress Photo Directory. Each image is used under the licence shown
        below. CC0 images are in the public domain; CC BY and CC BY-SA images
        are used with attribution to their authors.
      </p>

      <ul className="mt-10 divide-y divide-border border-y border-border">
        {imageCredits.map((credit) => (
          <li key={credit.sourceUrl} className="py-5">
            <p className="text-sm font-medium leading-snug text-foreground">
              {credit.title}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
              <span>{credit.author}</span>
              <span aria-hidden="true">·</span>
              <a
                href={credit.licenseUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="underline underline-offset-2 transition-colors hover:text-gold"
              >
                {credit.license}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={credit.sourceUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 underline underline-offset-2 transition-colors hover:text-gold"
              >
                View source
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
