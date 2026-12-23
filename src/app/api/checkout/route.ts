import { NextResponse } from "next/server";
import { z } from "zod";

import { products, shippingFee, shippingThreshold } from "@/lib/products";
import { clientKey, isBodyTooLarge, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        slug: z.string().min(1).max(80),
        quantity: z.number().int().min(1).max(10),
        size: z.string().max(12).optional(),
      })
    )
    .min(1)
    .max(40),
  customer: z.object({
    firstName: z.string().trim().min(2, "Enter your first name").max(60),
    lastName: z.string().trim().min(2, "Enter your last name").max(60),
    email: z.string().trim().email("Enter a valid email address").max(200),
    phone: z.string().trim().min(7, "Enter a contact number").max(30),
    address: z.string().trim().min(5, "Enter your street address").max(160),
    city: z.string().trim().min(2, "Enter your city").max(80),
    postalCode: z.string().trim().min(3, "Enter your postal code").max(20),
    country: z.string().trim().min(2, "Select a country").max(60),
    notes: z.string().trim().max(500).optional(),
  }),
  website: z.string().max(0).optional(),
});

const catalog = new Map(products.map((product) => [product.slug, product]));

function orderNumber() {
  const random = Math.floor(100000 + Math.random() * 900000);
  return `AUR-${random}`;
}

export async function POST(request: Request) {
  if (isBodyTooLarge(request)) {
    return NextResponse.json(
      { ok: false, message: "Your order is too large to process." },
      { status: 413 }
    );
  }

  const limit = rateLimit(clientKey(request, "checkout"), 6, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many attempts. Please wait a moment and try again.",
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "We couldn't read that request." },
      { status: 400 }
    );
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".");
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields.",
        fieldErrors,
      },
      { status: 422 }
    );
  }

  const { items, customer, website } = parsed.data;

  if (website) {
    return NextResponse.json(
      { ok: false, message: "This submission was blocked." },
      { status: 400 }
    );
  }

  const priced = items.map((item) => {
    const product = catalog.get(item.slug);
    if (!product) return null;
    return {
      slug: product.slug,
      name: product.name,
      size: item.size,
      quantity: item.quantity,
      unitPrice: product.price,
      lineTotal: product.price * item.quantity,
    };
  });

  if (priced.some((line) => line === null)) {
    return NextResponse.json(
      {
        ok: false,
        message: "One of the pieces in your bag is no longer available.",
      },
      { status: 409 }
    );
  }

  const subtotal = priced.reduce((total, line) => total + (line?.lineTotal ?? 0), 0);
  const shipping = subtotal >= shippingThreshold ? 0 : shippingFee;
  const total = subtotal + shipping;

  return NextResponse.json({
    ok: true,
    order: {
      number: orderNumber(),
      subtotal,
      shipping,
      total,
      currency: "USD",
      email: customer.email,
      name: `${customer.firstName} ${customer.lastName}`,
      items: priced,
    },
  });
}
