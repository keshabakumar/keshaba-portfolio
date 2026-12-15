"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ContactActions() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  async function copyText(value: string, field: "email" | "phone") {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  }

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
        <a
          href={`mailto:${PROFILE.email}`}
          className="flex min-w-0 items-center gap-3"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--accent)]">
            <Mail className="h-4 w-4" strokeWidth={1.6} />
          </span>
          <span className="min-w-0">
            <span className="block text-[12px] font-medium text-[var(--text-muted)]">
              Email
            </span>
            <span className="block truncate text-[13px] font-medium text-[var(--text-primary)]">
              {PROFILE.email}
            </span>
          </span>
        </a>
        <button
          type="button"
          onClick={() => copyText(PROFILE.email, "email")}
          aria-label="Copy email address"
          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
        >
          {copiedField === "email" ? (
            <Check className="h-4 w-4 text-emerald-600" strokeWidth={1.75} />
          ) : (
            <Copy className="h-4 w-4" strokeWidth={1.6} />
          )}
        </button>
      </div>

      <div className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
        <a
          href={`tel:${PROFILE.phone}`}
          className="flex min-w-0 items-center gap-3"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--accent)]">
            <Phone className="h-4 w-4" strokeWidth={1.6} />
          </span>
          <span className="min-w-0">
            <span className="block text-[12px] font-medium text-[var(--text-muted)]">
              Phone
            </span>
            <span className="tabular-nums block truncate text-[13px] font-medium text-[var(--text-primary)]">
              {PROFILE.phone}
            </span>
          </span>
        </a>
        <button
          type="button"
          onClick={() => copyText(PROFILE.phone, "phone")}
          aria-label="Copy phone number"
          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
        >
          {copiedField === "phone" ? (
            <Check className="h-4 w-4 text-emerald-600" strokeWidth={1.75} />
          ) : (
            <Copy className="h-4 w-4" strokeWidth={1.6} />
          )}
        </button>
      </div>

      <a
        href={PROFILE.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--border-strong)]"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] font-mono text-[12px] font-semibold text-[var(--accent)]">
            in
          </span>
          <div className="min-w-0">
            <span className="block text-[12px] font-medium text-[var(--text-muted)]">
              LinkedIn
            </span>
            <span className="block truncate text-[13px] font-medium text-[var(--text-primary)]">
              /in/keshaba-kumar-maharana
            </span>
          </div>
        </div>
        <ExternalLink
          className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
          strokeWidth={1.6}
        />
      </a>
    </div>
  );
}
