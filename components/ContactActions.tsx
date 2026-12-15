"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ContactActions() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function copyText(value: string, field: "email" | "phone") {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
      <div className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4 transition-colors hover:border-[var(--border-strong)]">
        <a
          href={`mailto:${PROFILE.email}`}
          className="flex min-w-0 items-center gap-3"
        >
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--accent-sky)]">
            <Mail className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <span className="min-w-0">
            <span className="block text-[12px] font-medium text-[var(--text-muted)]">
              Email
            </span>
            <span className="block truncate text-[13px] font-semibold text-white">
              {PROFILE.email}
            </span>
          </span>
        </a>
        <button
          type="button"
          onClick={() => copyText(PROFILE.email, "email")}
          aria-label="Copy email address"
          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/50 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-violet)] hover:text-white"
        >
          {copiedField === "email" ? (
            <Check className="h-4 w-4 text-emerald-400" strokeWidth={1.75} />
          ) : (
            <Copy className="h-4 w-4" strokeWidth={1.6} />
          )}
        </button>
      </div>

      <div className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4 transition-colors hover:border-[var(--border-strong)]">
        <a
          href={`tel:${PROFILE.phone}`}
          className="flex min-w-0 items-center gap-3"
        >
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--accent-gold)]">
            <Phone className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <span className="min-w-0">
            <span className="block text-[12px] font-medium text-[var(--text-muted)]">
              Phone
            </span>
            <span className="tabular-nums block truncate text-[13px] font-semibold text-white">
              {PROFILE.phone}
            </span>
          </span>
        </a>
        <button
          type="button"
          onClick={() => copyText(PROFILE.phone, "phone")}
          aria-label="Copy phone number"
          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/50 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-violet)] hover:text-white"
        >
          {copiedField === "phone" ? (
            <Check className="h-4 w-4 text-emerald-400" strokeWidth={1.75} />
          ) : (
            <Copy className="h-4 w-4" strokeWidth={1.6} />
          )}
        </button>
      </div>

      <a
        href={PROFILE.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4 transition-colors hover:border-[var(--accent-violet)]/60 md:col-span-2 lg:col-span-1"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] font-mono text-[13px] font-bold text-[var(--accent-periwinkle)]">
            in
          </span>
          <div className="min-w-0">
            <span className="block text-[12px] font-medium text-[var(--text-muted)]">
              LinkedIn
            </span>
            <span className="block truncate text-[13px] font-semibold text-white">
              /in/keshaba-kumar-maharana
            </span>
          </div>
        </div>
        <ExternalLink
          className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
          strokeWidth={1.6}
        />
      </a>

      <span className="sr-only" aria-live="polite">
        {copiedField ? `${copiedField} copied to clipboard` : ""}
      </span>
    </div>
  );
}
