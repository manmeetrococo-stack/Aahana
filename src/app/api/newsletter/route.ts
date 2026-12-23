import { NextResponse } from "next/server";
import { z } from "zod";

import { clientKey, isBodyTooLarge, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const schema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(200),
  source: z.string().max(40).optional(),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  if (isBodyTooLarge(request, 4000)) {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 413 });
  }

  const limit = rateLimit(clientKey(request, "newsletter"), 5, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, message: "Too many attempts. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Enter a valid email address.",
      },
      { status: 422 }
    );
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
