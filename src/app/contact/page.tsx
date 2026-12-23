import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the Aurélie atelier about an order, sizing, repairs or a private appointment in Paris.",
};

const ringSizes = [
  { us: "5", eu: "49", uk: "J½", mm: "49.3" },
  { us: "6", eu: "52", uk: "L½", mm: "51.9" },
  { us: "7", eu: "54", uk: "N½", mm: "54.4" },
  { us: "8", eu: "57", uk: "P½", mm: "57.0" },
  { us: "9", eu: "59", uk: "R½", mm: "59.5" },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-border bg-gradient-to-b from-sand/60 to-background">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-xl">
            <p className="eyebrow">Contact</p>
            <h1 className="mt-3 font-display text-5xl font-light leading-[1.02] sm:text-6xl">
              Talk to the atelier
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Questions about a piece, a resizing, or a repair? A real person in
              Paris reads every message and replies within one working day.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <h2 className="font-display text-2xl font-light">Reach us directly</h2>
            <ul className="mt-5 space-y-5 text-sm">
              <li className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sand text-gold">
                  <Mail className="size-4" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Email
                  </p>
                  <a
                    href="mailto:care@aurelie.com"
                    className="mt-1 block font-medium text-foreground transition-colors hover:text-gold"
                  >
                    care@aurelie.com
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sand text-gold">
                  <Phone className="size-4" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Phone
                  </p>
                  <a
                    href="tel:+14155550142"
                    className="mt-1 block font-medium text-foreground transition-colors hover:text-gold"
                  >
                    +1 (415) 555-0142
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sand text-gold">
                  <MapPin className="size-4" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Atelier
                  </p>
                  <p className="mt-1 font-medium text-foreground">
                    12 Rue de Sévigné
                    <br />
                    75004 Paris, France
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sand text-gold">
                  <Clock className="size-4" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Hours
                  </p>
                  <p className="mt-1 font-medium text-foreground">
                    Mon–Fri, 10:00–18:00
                    <br />
                    Saturday by appointment
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-8 rounded-md border border-gold/30 bg-sand/50 p-5 text-sm">
              <p className="font-display text-lg text-foreground">
                Visiting in person
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                The atelier is open by appointment so we can give you our full
                attention. Choose “Private appointment” in the form and we&apos;ll
                suggest a time.
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section id="shipping" className="scroll-mt-28 border-y border-border bg-sand/40">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-xl">
            <p className="eyebrow">The practical bits</p>
            <h2 className="mt-3 font-display text-4xl font-light leading-tight">
              Shipping & returns
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div className="rounded-md border border-border bg-background p-5">
              <h3 className="font-display text-xl">Delivery</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Complimentary insured shipping on orders over $150. In-stock
                pieces leave the atelier in 1–3 working days; made-to-order
                pieces take up to three weeks.
              </p>
            </div>
            <div className="rounded-md border border-border bg-background p-5">
              <h3 className="font-display text-xl">Returns</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                30 days from delivery, unworn and in original packaging. Engraved
                and bespoke pieces are final sale. We cover return shipping on
                faulty pieces.
              </p>
            </div>
            <div className="rounded-md border border-border bg-background p-5">
              <h3 className="font-display text-xl">Duties</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Orders to the EU and UK are shipped duty paid. For other
                destinations, any local duties or taxes are payable by the
                recipient on delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="sizes" className="mx-auto w-full max-w-7xl scroll-mt-28 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="max-w-sm">
            <p className="eyebrow">Size guide</p>
            <h2 className="mt-3 font-display text-4xl font-light leading-tight">
              Find your ring size
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Measure the inside diameter of a ring that already fits, or wrap a
              strip of paper around your finger and divide the length by 3.14.
              Between sizes? Choose the larger — resizing is complimentary in the
              first year.
            </p>
          </div>

          <div className="overflow-hidden rounded-md border border-border">
            <table className="w-full text-sm">
              <caption className="sr-only">
                Ring size conversion chart from US to EU, UK and millimetres
              </caption>
              <thead className="bg-sand/70 text-left text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium sm:px-6">
                    US
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium sm:px-6">
                    EU
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium sm:px-6">
                    UK
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium sm:px-6">
                    Inside Ø
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-card">
                {ringSizes.map((size) => (
                  <tr key={size.us}>
                    <td className="px-4 py-3 tabular-nums text-foreground sm:px-6">
                      {size.us}
                    </td>
                    <td className="px-4 py-3 tabular-nums sm:px-6">{size.eu}</td>
                    <td className="px-4 py-3 sm:px-6">{size.uk}</td>
                    <td className="px-4 py-3 tabular-nums sm:px-6">
                      {size.mm} mm
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="font-display text-2xl font-light">A few common questions</h2>
          <Accordion type="single" collapsible className="mt-4 w-full">
            <AccordionItem value="order">
              <AccordionTrigger className="text-left font-display text-lg">
                Can I change my order after placing it?
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Email us within two hours and we will amend it if it has not
                  entered production. After that, changes to made-to-order pieces
                  may not be possible, but you can return an unworn piece within 30
                  days.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="engraving">
              <AccordionTrigger className="text-left font-display text-lg">
                Do you offer engraving?
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Yes — hand engraving is complimentary on signet rings and
                  pendants. Add a note at checkout or ask us before ordering. Allow
                  an extra 5–7 days for engraved pieces.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="payment">
              <AccordionTrigger className="text-left font-display text-lg">
                How does payment work?
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  After you place an order we email a secure one-time payment link.
                  We never ask for card details over email and card details are
                  never entered or stored on this website.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </>
  );
}
