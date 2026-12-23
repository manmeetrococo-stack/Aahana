"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  LockKeyhole,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { toast } from "sonner";

import { useCart } from "@/components/cart/cart-provider";
import { Input } from "@/components/ui/input";
import { formatPrice, shippingFee, shippingThreshold } from "@/lib/products";
import { cn } from "@/lib/utils";

type Fields = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  notes: string;
};

type Order = {
  number: string;
  subtotal: number;
  shipping: number;
  total: number;
  currency: string;
  email: string;
  name: string;
  items: Array<{
    slug: string;
    name: string;
    size?: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }>;
};

const initialFields: Fields = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
  country: "India",
  notes: "",
};

const fieldOrder: Array<keyof Fields> = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "address",
  "city",
  "postalCode",
  "country",
];

const idByField: Record<string, string> = {
  firstName: "first-name",
  lastName: "last-name",
  email: "checkout-email",
  phone: "phone",
  address: "address",
  city: "city",
  postalCode: "postal-code",
  country: "country",
  notes: "notes",
};

function validate(fields: Fields) {
  const errors: Record<string, string> = {};
  if (fields.firstName.trim().length < 2) errors.firstName = "Enter your first name.";
  if (fields.lastName.trim().length < 2) errors.lastName = "Enter your last name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
    errors.email = "Enter a valid email address.";
  if (fields.phone.replace(/[^\d]/g, "").length < 7)
    errors.phone = "Enter a contact number.";
  if (fields.address.trim().length < 5) errors.address = "Enter your street address.";
  if (fields.city.trim().length < 2) errors.city = "Enter your city.";
  if (fields.postalCode.trim().length < 3) errors.postalCode = "Enter your postal code.";
  if (!fields.country) errors.country = "Select a country.";
  return errors;
}

export function CheckoutForm() {
  const { lines, subtotal, hydrated, clearCart } = useCart();
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [banner, setBanner] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [website, setWebsite] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "success") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      successRef.current?.focus();
    }
  }, [status]);

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    if (errors[key]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
    }
    if (banner) setBanner("");
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (status === "submitting") return;

    const clientErrors = validate(fields);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setBanner("Please check the highlighted fields below.");
      const first = fieldOrder.find((key) => clientErrors[key]);
      if (first) document.getElementById(idByField[first])?.focus();
      return;
    }

    setStatus("submitting");
    setBanner("");

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: lines.map((line) => ({
            slug: line.slug,
            quantity: line.quantity,
            size: line.size,
          })),
          customer: {
            firstName: fields.firstName.trim(),
            lastName: fields.lastName.trim(),
            email: fields.email.trim(),
            phone: fields.phone.trim(),
            address: fields.address.trim(),
            city: fields.city.trim(),
            postalCode: fields.postalCode.trim(),
            country: fields.country,
            notes: fields.notes.trim() || undefined,
          },
          website,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            message?: string;
            fieldErrors?: Record<string, string>;
            order?: Order;
          }
        | null;

      if (!response.ok || !data?.ok || !data.order) {
        const serverErrors: Record<string, string> = {};
        for (const [key, value] of Object.entries(data?.fieldErrors ?? {})) {
          serverErrors[key.replace("customer.", "")] = value;
        }
        setErrors(serverErrors);
        setBanner(
          data?.message ?? "We couldn't place your order. Please try again."
        );
        toast.error("Order not placed", {
          description: data?.message ?? "Check your details and try again.",
        });
        setStatus("idle");
        return;
      }

      setOrder(data.order);
      setStatus("success");
      clearCart();
      toast.success("Order received", {
        description: `Your order ${data.order.number} is confirmed.`,
      });
    } catch {
      setBanner("Check your connection and try again.");
      toast.error("Order not placed", {
        description: "Check your connection and try again.",
      });
      setStatus("idle");
    }
  }

  if (!hydrated) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="h-8 w-52 animate-pulse rounded bg-secondary" />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="h-96 animate-pulse rounded-md bg-secondary" />
          <div className="h-72 animate-pulse rounded-md bg-secondary" />
        </div>
      </div>
    );
  }

  if (status === "success" && order) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="mx-auto w-full max-w-3xl px-4 py-14 outline-none sm:px-6 lg:py-20"
      >
        <div className="flex flex-col items-center text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="size-8" strokeWidth={1.5} />
          </span>
          <p className="eyebrow mt-6">Order confirmed</p>
          <h1 className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl">
            Thank you, {order.name.split(" ")[0]}.
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            Your order <span className="font-medium text-foreground">{order.number}</span>{" "}
            is confirmed. We&apos;ve sent a summary to {order.email}.
          </p>
        </div>

        <div className="mt-10 rounded-md border border-border bg-card">
          <div className="border-b border-border px-5 py-4 sm:px-6">
            <h2 className="font-display text-xl">Your pieces</h2>
          </div>
          <ul className="divide-y divide-border px-5 sm:px-6">
            {order.items.map((item) => (
              <li
                key={`${item.slug}-${item.size ?? ""}`}
                className="flex items-center justify-between gap-4 py-4 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-foreground">{item.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Qty {item.quantity}
                    {item.size ? ` · Size ${item.size}` : ""}
                  </p>
                </div>
                <span className="tabular-nums">{formatPrice(item.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <dl className="space-y-2 border-t border-border px-5 py-4 text-sm sm:px-6">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd className="tabular-nums">{formatPrice(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd className="tabular-nums">
                {order.shipping === 0 ? "Complimentary" : formatPrice(order.shipping)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-border pt-2 text-base font-medium">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatPrice(order.total)}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-5 flex gap-3 rounded-md border border-gold/30 bg-sand/60 p-4 text-sm text-muted-foreground">
          <LockKeyhole className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.6} />
          <p>
            Next, a secure UPI or card payment link will arrive at {order.email}
            within a few minutes, along with your GST invoice. Your pieces are
            reserved once payment clears, and we&apos;ll email tracking as soon as
            they leave the Jaipur atelier.
          </p>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/shop"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-primary px-7 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-ink"
          >
            Continue shopping
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-border px-7 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            Contact the atelier
          </Link>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-16 text-center sm:px-6 lg:py-24">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-sand text-gold">
          <ShoppingBag className="size-7" strokeWidth={1.3} />
        </span>
        <h1 className="mt-6 font-display text-4xl font-light">Your bag is empty</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Add a piece before checking out — we&apos;ll keep it here for you.
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-flex h-12 items-center gap-2 rounded-sm bg-primary px-7 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-ink"
        >
          Shop the collection
          <ArrowRight className="size-4" />
        </Link>
      </div>
    );
  }

  const shipping = subtotal >= shippingThreshold ? 0 : shippingFee;
  const total = subtotal + shipping;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="max-w-xl">
        <p className="eyebrow">Secure checkout</p>
        <h1 className="mt-2 font-display text-4xl font-light leading-tight sm:text-5xl">
          Almost yours
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Tell us where to send your pieces. No card details are collected on
          this page — we&apos;ll email a secure UPI or card payment link after you confirm.
        </p>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
        <form onSubmit={onSubmit} noValidate className="order-2 lg:order-1">
          <fieldset disabled={status === "submitting"} className="disabled:opacity-70">
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-foreground">
              1. Contact
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="first-name" className="text-sm text-foreground">
                  First name
                </label>
                <Input
                  id="first-name"
                  name="firstName"
                  autoComplete="given-name"
                  value={fields.firstName}
                  onChange={(event) => update("firstName", event.target.value)}
                  aria-invalid={Boolean(errors.firstName)}
                  aria-describedby={errors.firstName ? "first-name-error" : undefined}
                  className={cn("h-11", errors.firstName && "border-destructive")}
                />
                {errors.firstName && (
                  <p id="first-name-error" className="text-xs text-destructive">
                    {errors.firstName}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <label htmlFor="last-name" className="text-sm text-foreground">
                  Last name
                </label>
                <Input
                  id="last-name"
                  name="lastName"
                  autoComplete="family-name"
                  value={fields.lastName}
                  onChange={(event) => update("lastName", event.target.value)}
                  aria-invalid={Boolean(errors.lastName)}
                  aria-describedby={errors.lastName ? "last-name-error" : undefined}
                  className={cn("h-11", errors.lastName && "border-destructive")}
                />
                {errors.lastName && (
                  <p id="last-name-error" className="text-xs text-destructive">
                    {errors.lastName}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <label htmlFor="checkout-email" className="text-sm text-foreground">
                  Email
                </label>
                <Input
                  id="checkout-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={fields.email}
                  onChange={(event) => update("email", event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "checkout-email-error" : undefined}
                  className={cn("h-11", errors.email && "border-destructive")}
                />
                {errors.email && (
                  <p id="checkout-email-error" className="text-xs text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <label htmlFor="phone" className="text-sm text-foreground">
                  Phone
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={fields.phone}
                  onChange={(event) => update("phone", event.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className={cn("h-11", errors.phone && "border-destructive")}
                />
                {errors.phone && (
                  <p id="phone-error" className="text-xs text-destructive">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <h2 className="mt-9 text-xs font-medium uppercase tracking-[0.2em] text-foreground">
              2. Shipping address
            </h2>
            <div className="mt-4 grid gap-4">
              <div className="space-y-1.5">
                <label htmlFor="address" className="text-sm text-foreground">
                  Street address
                </label>
                <Input
                  id="address"
                  name="address"
                  autoComplete="street-address"
                  value={fields.address}
                  onChange={(event) => update("address", event.target.value)}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? "address-error" : undefined}
                  className={cn("h-11", errors.address && "border-destructive")}
                />
                {errors.address && (
                  <p id="address-error" className="text-xs text-destructive">
                    {errors.address}
                  </p>
                )}
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5 sm:col-span-1">
                  <label htmlFor="city" className="text-sm text-foreground">
                    City
                  </label>
                  <Input
                    id="city"
                    name="city"
                    autoComplete="address-level2"
                    value={fields.city}
                    onChange={(event) => update("city", event.target.value)}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? "city-error" : undefined}
                    className={cn("h-11", errors.city && "border-destructive")}
                  />
                  {errors.city && (
                    <p id="city-error" className="text-xs text-destructive">
                      {errors.city}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="postal-code" className="text-sm text-foreground">
                    Postal code
                  </label>
                  <Input
                    id="postal-code"
                    name="postalCode"
                    autoComplete="postal-code"
                    value={fields.postalCode}
                    onChange={(event) => update("postalCode", event.target.value)}
                    aria-invalid={Boolean(errors.postalCode)}
                    aria-describedby={errors.postalCode ? "postal-code-error" : undefined}
                    className={cn("h-11", errors.postalCode && "border-destructive")}
                  />
                  {errors.postalCode && (
                    <p id="postal-code-error" className="text-xs text-destructive">
                      {errors.postalCode}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="country" className="text-sm text-foreground">
                    Country
                  </label>
                  <select
                    id="country"
                    name="country"
                    autoComplete="country-name"
                    value={fields.country}
                    onChange={(event) => update("country", event.target.value)}
                    aria-invalid={Boolean(errors.country)}
                    aria-describedby={errors.country ? "country-error" : undefined}
                    className={cn(
                      "h-11 w-full rounded-md border border-input bg-background px-3 text-base outline-none transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:text-sm",
                      errors.country && "border-destructive"
                    )}
                  >
                    <option value="">Select country</option>
                    <option>India</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>France</option>
                    <option>Germany</option>
                    <option>India</option>
                    <option>Canada</option>
                    <option>Australia</option>
                    <option>Japan</option>
                    <option>Other</option>
                  </select>
                  {errors.country && (
                    <p id="country-error" className="text-xs text-destructive">
                      {errors.country}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="notes" className="text-sm text-foreground">
                  Gift note or delivery instructions{" "}
                  <span className="text-muted-foreground">(optional)</span>
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  maxLength={500}
                  value={fields.notes}
                  onChange={(event) => update("notes", event.target.value)}
                  className="w-full rounded-md border border-input bg-transparent px-3 py-2.5 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:text-sm"
                  placeholder="Anything we should know?"
                />
              </div>
            </div>

            <div className="mt-9">
              <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-foreground">
                3. Payment
              </h2>
              <div className="mt-4 flex gap-3 rounded-md border border-border bg-sand/50 p-4">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-gold" strokeWidth={1.5} />
                <div className="text-sm">
                  <p className="font-medium text-foreground">Secure UPI or card payment</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    After you confirm, we email a one-time UPI or card payment link.
                    No payment details are entered or stored on this site.
                  </p>
                </div>
              </div>
            </div>

            <div aria-hidden="true" className="absolute -left-[9999px]">
              <label htmlFor="website-field">Website</label>
              <input
                id="website-field"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </div>
          </fieldset>

          {banner && (
            <div
              role="alert"
              className="mt-6 rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
            >
              {banner}
            </div>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-primary px-6 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Placing order…
              </>
            ) : (
              <>
                <LockKeyhole className="size-4" />
                Place order — {formatPrice(total)}
              </>
            )}
          </button>

          <p className="mt-3 text-center text-[0.68rem] text-muted-foreground">
            By placing your order you agree to our{" "}
            <Link href="/contact#shipping" className="underline underline-offset-2">
              shipping & returns policy
            </Link>
            .
          </p>
        </form>

        <aside className="order-1 h-fit rounded-md border border-border bg-card p-5 sm:p-6 lg:order-2 lg:sticky lg:top-28">
          <h2 className="font-display text-2xl font-light">Order summary</h2>
          <ul className="mt-4 divide-y divide-border">
            {lines.map((line) => (
              <li
                key={`${line.slug}-${line.size ?? ""}`}
                className="flex items-center gap-3 py-3"
              >
                <div className="relative size-14 shrink-0 overflow-hidden rounded-sm bg-sand">
                  <Image
                    src={line.product.image}
                    alt={line.product.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{line.product.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Qty {line.quantity}
                    {line.size ? ` · Size ${line.size}` : ""}
                  </p>
                </div>
                <span className="text-sm tabular-nums">
                  {formatPrice(line.lineTotal)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-3 space-y-2 border-t border-border pt-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd className="tabular-nums">
                {shipping === 0 ? (
                  <span className="text-emerald-700">Complimentary</span>
                ) : (
                  formatPrice(shipping)
                )}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-border pt-2 text-base font-medium">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatPrice(total)}</dd>
            </div>
          </dl>

          <ul className="mt-5 space-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
            <li className="flex items-center gap-2">
              <Check className="size-3.5 text-gold" strokeWidth={2} />
              Certificate of authenticity and GST invoice included
            </li>
            <li className="flex items-center gap-2">
              <Check className="size-3.5 text-gold" strokeWidth={2} />
              30-day returns on unworn pieces
            </li>
            <li className="flex items-center gap-2">
              <Check className="size-3.5 text-gold" strokeWidth={2} />
              Insured delivery across India
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
