"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Fields = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialFields: Fields = { name: "", email: "", subject: "", message: "" };

const subjects = [
  "Order enquiry",
  "Sizing & fit",
  "Repairs & care",
  "Private appointment",
  "Something else",
];

function validate(fields: Fields) {
  const errors: Record<string, string> = {};
  if (fields.name.trim().length < 2) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
    errors.email = "Enter a valid email address.";
  if (!fields.subject) errors.subject = "Choose a subject.";
  if (fields.message.trim().length < 20)
    errors.message = "Tell us a little more — at least 20 characters.";
  return errors;
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [banner, setBanner] = useState("");
  const [website, setWebsite] = useState("");

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    if (errors[key]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
    }
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (status === "submitting") return;

    const clientErrors = validate(fields);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setBanner("Please check the highlighted fields below.");
      const first = ["name", "email", "subject", "message"].find(
        (key) => clientErrors[key]
      );
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setStatus("submitting");
    setBanner("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          subject: fields.subject,
          message: fields.message.trim(),
          website,
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; fieldErrors?: Record<string, string> }
        | null;

      if (!response.ok || !data?.ok) {
        setErrors(data?.fieldErrors ?? {});
        setBanner(data?.message ?? "We couldn't send your message. Please try again.");
        toast.error("Message not sent", {
          description: data?.message ?? "Please try again in a moment.",
        });
        setStatus("idle");
        return;
      }

      setFields(initialFields);
      setErrors({});
      setStatus("success");
      toast.success("Message sent", {
        description: "Our atelier will reply within one working day.",
      });
    } catch {
      setBanner("Check your connection and try again.");
      toast.error("Message not sent", {
        description: "Check your connection and try again.",
      });
      setStatus("idle");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-md border border-border bg-card p-5 sm:p-7"
    >
      {status === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="mb-6 flex gap-3 rounded-md border border-emerald-600/20 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          <p>
            Your message is with the atelier. We&apos;ll reply to you within one
            working day.
          </p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="text-sm text-foreground">
            Your name
          </label>
          <Input
            id="contact-name"
            autoComplete="name"
            value={fields.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={cn("h-11", errors.name && "border-destructive")}
          />
          {errors.name && (
            <p id="contact-name-error" className="text-xs text-destructive">
              {errors.name}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="text-sm text-foreground">
            Email
          </label>
          <Input
            id="contact-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={fields.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={cn("h-11", errors.email && "border-destructive")}
          />
          {errors.email && (
            <p id="contact-email-error" className="text-xs text-destructive">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 space-y-1.5">
        <label htmlFor="contact-subject" className="text-sm text-foreground">
          Subject
        </label>
        <select
          id="contact-subject"
          value={fields.subject}
          onChange={(event) => update("subject", event.target.value)}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          className={cn(
            "h-11 w-full rounded-md border border-input bg-background px-3 text-base outline-none transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:text-sm",
            errors.subject && "border-destructive"
          )}
        >
          <option value="">Choose a subject</option>
          {subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
        {errors.subject && (
          <p id="contact-subject-error" className="text-xs text-destructive">
            {errors.subject}
          </p>
        )}
      </div>

      <div className="mt-4 space-y-1.5">
        <label htmlFor="contact-message" className="text-sm text-foreground">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={6}
          maxLength={2000}
          value={fields.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="How can we help?"
          className={cn(
            "w-full rounded-md border border-input bg-transparent px-3 py-2.5 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:text-sm",
            errors.message && "border-destructive"
          )}
        />
        <div className="flex items-start justify-between gap-3">
          {errors.message ? (
            <p id="contact-message-error" className="text-xs text-destructive">
              {errors.message}
            </p>
          ) : (
            <span className="text-xs text-muted-foreground">
              Include your order number if you have one.
            </span>
          )}
          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
            {fields.message.length}/2000
          </span>
        </div>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      {banner && (
        <div
          role="alert"
          className="mt-5 rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          {banner}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-primary px-7 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send className="size-4" />
            Send message
          </>
        )}
      </button>
      <p className="mt-3 text-xs text-muted-foreground">
        We only use your details to reply. Never shared, never sold.
      </p>
    </form>
  );
}
