"use client";

import { useState } from "react";
import { ArrowRight, Loader2, Check } from "lucide-react";
import { toast } from "sonner";

export function NewsletterForm({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setMessage("Enter a valid email address.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, source: "home", website }),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string }
        | null;

      if (!response.ok || !data?.ok) {
        setStatus("error");
        setMessage(data?.message ?? "We couldn't add you just now. Please try again.");
        return;
      }

      setStatus("success");
      setMessage("You're on the list. Look out for our next letter.");
      setEmail("");
      toast.success("Welcome to Aurélie", {
        description: "You're on the list for new pieces and atelier stories.",
      });
    } catch {
      setStatus("error");
      setMessage("Check your connection and try again.");
    }
  }

  const isDark = tone === "dark";

  return (
    <form onSubmit={onSubmit} noValidate className="w-full max-w-lg">
      <div
        className={`flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3 ${
          isDark ? "border-background/25" : "border-border"
        }`}
      >
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="Your email address"
          aria-invalid={status === "error"}
          aria-describedby={message ? "newsletter-message" : undefined}
          className={`h-12 min-w-0 flex-1 rounded-sm border px-4 text-base outline-none transition-colors sm:text-sm ${
            isDark
              ? "border-background/25 bg-transparent text-background placeholder:text-background/50 focus:border-gold"
              : "border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-gold"
          } ${status === "error" ? "border-destructive" : ""}`}
        />
        <div aria-hidden="true" className="hidden">
          <input
            tabIndex={-1}
            autoComplete="off"
            name="website"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading" || status === "success"}
          className={`inline-flex h-12 items-center justify-center gap-2 rounded-sm px-6 text-xs font-semibold uppercase tracking-[0.18em] transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${
            isDark
              ? "bg-background text-ink hover:bg-gold hover:text-white"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          }`}
        >
          {status === "loading" ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Joining…
            </>
          ) : status === "success" ? (
            <>
              <Check className="size-4" />
              Subscribed
            </>
          ) : (
            <>
              Subscribe
              <ArrowRight className="size-4" />
            </>
          )}
        </button>
      </div>

      <p
        id="newsletter-message"
        role={status === "error" ? "alert" : "status"}
        aria-live="polite"
        className={`mt-3 min-h-5 text-xs ${
          status === "error"
            ? isDark
              ? "text-red-300"
              : "text-destructive"
            : isDark
              ? "text-background/70"
              : "text-muted-foreground"
        }`}
      >
        {message || "One thoughtful letter a month. No noise, unsubscribe anytime."}
      </p>
    </form>
  );
}
