import { NextResponse } from "next/server";
import { z } from "zod";

import { clientKey, isBodyTooLarge, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: z.string().trim().email("Enter a valid email address").max(200),
  subject: z.string().trim().min(2, "Choose a subject").max(80),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more — at least 20 characters")
    .max(2000, "Keep your message under 2000 characters"),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  if (isBodyTooLarge(request, 12_000)) {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 413 });
  }

  const limit = rateLimit(clientKey(request, "contact"), 4, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, message: "Too many messages. Please try again shortly." },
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

  if (parsed.data.website) {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
