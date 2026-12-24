import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { formatPrice, shippingThreshold } from "@/lib/products";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the Aahana studio about an order, sizing, repairs or a private appointment in Jaipur.",
};

const ringSizes = [
  { india: "8", us: "4½", mm: "15.3" },
  { india: "10", us: "5½", mm: "16.1" },
  { india: "12", us: "6½", mm: "16.9" },
  { india: "14", us: "7½", mm: "17.7" },
  { india: "16", us: "8½", mm: "18.5" },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-border bg-gradient-to-b from-sand/60 to-background">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-xl">
            <p className="eyebrow">Contact</p>
            <h1 className="mt-3 font-display text-5xl font-light leading-[1.02] sm:text-6xl">
              Talk to the studio
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Questions about a piece, your size, or an exchange? A real person
              in Jaipur reads every message and replies within one working day.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Reveal className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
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
                    href="mailto:care@aahana.com"
                    className="mt-1 block font-medium text-foreground transition-colors hover:text-gold"
                  >
                    care@aahana.com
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
                    href="tel:+919829001234"
                    className="mt-1 block font-medium text-foreground transition-colors hover:text-gold"
                  >
                    +91 98290 01234
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sand text-gold">
                  <MapPin className="size-4" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Studio
                  </p>
                  <p className="mt-1 font-medium text-foreground">
                    17 Haveli Marg, Civil Lines
                    <br />
                    Jaipur 302006, Rajasthan, India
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
                    Mon–Sat, 10:30–19:00 IST
                    <br />
                    Sunday by appointment
                  </p>
                </div>
              </li>
            </ul>

            <a
              href="https://wa.me/919829001234?text=Hello%20Aahana%2C%20I%27d%20like%20some%20help%20choosing%20a%20piece."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-sm border border-border bg-background px-5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <MessageCircle className="size-4" strokeWidth={1.6} />
              Chat on WhatsApp
            </a>

            <div className="mt-8 rounded-md border border-gold/30 bg-sand/50 p-5 text-sm">
              <p className="font-display text-lg text-foreground">
                Visiting in person
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                The studio is open by appointment so we can give you our full
                attention. Choose “Private appointment” in the form and we&apos;ll
                suggest a time.
              </p>
            </div>
          </div>

          <ContactForm />
        </Reveal>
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
            <Reveal className="rounded-md border border-border bg-background p-5">
              <h3 className="font-display text-xl">Delivery</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Free shipping across India on orders over{" "}
                {formatPrice(shippingThreshold)}. In-stock pieces leave our Jaipur
                studio within 24–48 hours and arrive in 3–6 working days.
              </p>
            </Reveal>
            <Reveal
              delay={0.08}
              className="rounded-md border border-border bg-background p-5"
            >
              <h3 className="font-display text-xl">Returns</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                7 days from delivery, unworn and in original packaging. Pierced
                earrings and engraved pieces are final sale. We cover return
                shipping across India on faulty pieces.
              </p>
            </Reveal>
            <Reveal
              delay={0.16}
              className="rounded-md border border-border bg-background p-5"
            >
              <h3 className="font-display text-xl">GST & billing</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                All prices include GST. A GST invoice is issued with every order.
                International orders may attract local duties payable on delivery.
              </p>
            </Reveal>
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
              Between sizes? Choose the larger — most of our rings are adjustable
              free-size.
            </p>
          </div>

          <div className="overflow-hidden rounded-md border border-border">
            <table className="w-full text-sm">
              <caption className="sr-only">
                Indian ring size chart with US conversion and inside diameter in millimetres
              </caption>
              <thead className="bg-sand/70 text-left text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium sm:px-6">
                    India
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium sm:px-6">
                    US
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium sm:px-6">
                    Inside Ø
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-card">
                {ringSizes.map((size) => (
                  <tr key={size.india}>
                    <td className="px-4 py-3 tabular-nums text-foreground sm:px-6">
                      {size.india}
                    </td>
                    <td className="px-4 py-3 tabular-nums sm:px-6">{size.us}</td>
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
                  may not be possible, but you can return an unworn piece within 7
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
                  Yes — engraving is available on signet rings and pendants. Add a
                  note at checkout or ask us before ordering. Allow an extra 2–3
                  days for engraved pieces.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="payment">
              <AccordionTrigger className="text-left font-display text-lg">
                How does payment work?
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  After you place an order we email a secure one-time UPI or card payment
                  link. We never ask for payment details over email, and none are
                  entered or stored on this website.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </>
  );
}
