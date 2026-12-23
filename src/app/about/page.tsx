import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gem, HandHeart, Leaf, ShieldCheck } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { jewelleryImage } from "@/lib/products";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "Aahana is a Jaipur jewellery atelier making kundan, polki and BIS-hallmarked gold pieces by hand, in small batches.",
};

const principles = [
  {
    icon: Leaf,
    title: "BIS-hallmarked gold",
    text: "Every piece is made in 22k or 18k BIS-hallmarked gold, assay certified and responsibly sourced.",
  },
  {
    icon: Gem,
    title: "Kundan & polki",
    text: "Uncut polki diamonds, kundan settings and freshwater pearls, chosen by hand for cut and lustre.",
  },
  {
    icon: HandHeart,
    title: "Small batches",
    text: "Most pieces are made in runs of twenty or fewer, finished at the bench in Jaipur.",
  },
  {
    icon: ShieldCheck,
    title: "Kept for life",
    text: "Free lifetime cleaning and repairs, because jewellery should outlast trends.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-gradient-to-b from-sand/60 to-background">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-8 lg:py-20">
          <div className="max-w-lg">
            <p className="eyebrow">Our story</p>
            <h1 className="mt-4 font-display text-5xl font-light leading-[0.98] sm:text-6xl">
              Jewellery for the life you actually live.
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Aahana is a small atelier in Jaipur, making Indian fine jewellery that
              is quietly extraordinary — pieces you can wear to a wedding, to the
              office and every ordinary day in between.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              We grew up watching heirloom jewellery come out only for weddings, then
              return to the locker. So we make pieces that are sturdy enough for
              daily life and refined enough for the biggest days of all.
            </p>
            <Link
              href="/shop"
              className="mt-7 inline-flex h-12 items-center gap-2 rounded-sm bg-primary px-7 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-ink"
            >
              Explore the collection
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-sand sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src={jewelleryImage("brideHappy")}
              alt="A happy Indian bride wearing traditional kundan bridal jewellery"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">At the bench</p>
            <h2 className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl">
              Slow by design
            </h2>
          </div>
          <div className="max-w-2xl space-y-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p className="font-display text-2xl font-light leading-snug text-foreground sm:text-3xl">
              “We choose the stone first, then draw the setting around it. No two
              pieces leave the bench identical.”
            </p>
            <p>
              Each piece begins as a sketch and a loose stone. Our goldsmiths
              build the setting by hand, set every stone under a loupe, then
              polish the piece over several passes until the light moves across
              it the way it should.
            </p>
            <p>
              It takes longer. It is the only way we know to make jewellery that
              still feels right in ten years. Because of this, many pieces are
              made in small batches and some are made to order — we would rather
              do that than rush a setting.
            </p>
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-md bg-sand">
              <Image
                src={jewelleryImage("jewelryDesigning")}
                alt="A goldsmith designing and finishing a piece by hand"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="craft" className="scroll-mt-28 border-y border-border bg-sand/40">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-xl">
            <p className="eyebrow">Craft & materials</p>
            <h2 className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl">
              What we will not compromise on
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Fine jewellery should be honest about what it is made of. These are
              the four things every Aahana piece shares.
            </p>
          </div>

          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle, index) => (
              <div key={principle.title} className="border-t border-border pt-5">
                <div className="flex items-center justify-between">
                  <principle.icon className="size-5 text-gold" strokeWidth={1.4} />
                  <span className="font-display text-sm text-muted-foreground">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-light">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {principle.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="care" className="mx-auto w-full max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="max-w-sm">
            <p className="eyebrow">Care guide</p>
            <h2 className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl">
              Keeping it beautiful
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Gold is forgiving, but it still likes a little attention. A few
              simple habits keep your pieces looking as they did on day one.
            </p>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-md bg-sand">
              <Image
                src={jewelleryImage("necklaceTraditional")}
                alt="A traditional Indian gold necklace arranged for care"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <Accordion type="single" collapsible defaultValue="clean" className="w-full">
            <AccordionItem value="clean">
              <AccordionTrigger className="text-left font-display text-xl">
                Cleaning at home
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Wipe pieces with the soft cloth included after wearing. For a
                  deeper clean, use lukewarm water with a drop of mild soap and a
                  soft brush, then dry fully before storing. Avoid ultrasonic
                  cleaners on pearls and opals.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="store">
              <AccordionTrigger className="text-left font-display text-xl">
                Storing your pieces
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Store each piece separately in its pouch to prevent scratches.
                  Keep chains fastened to avoid tangling, and store pearls away
                  from direct sunlight. Remove jewellery before swimming, showering
                  or applying perfume and lotion.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="repairs">
              <AccordionTrigger className="text-left font-display text-xl">
                Lifetime repairs
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Every Aahana piece includes complimentary cleaning and repairs
                  for life, including clasp replacement and re-tipping of claws.
                  Email care@aahana.com with a photo and we will arrange insured
                  shipping both ways.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="resize">
              <AccordionTrigger className="text-left font-display text-xl">
                Resizing & resetting
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Ring resizing is complimentary within the first year, and
                  available at cost afterwards. If you would like a stone reset
                  into a new design, our atelier can quote this individually —{" "}
                  <Link href="/contact" className="underline underline-offset-2 hover:text-foreground">
                    start a conversation
                  </Link>
                  .
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <section className="bg-ink text-background">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:py-16">
          <div className="max-w-xl">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-gold-soft">
              Visit the atelier
            </p>
            <h2 className="mt-3 font-display text-3xl font-light leading-tight sm:text-4xl">
              See the pieces in person, by appointment.
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-sm bg-background px-7 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-gold hover:text-white"
          >
            Book a visit
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
