import { Download } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "#labs", label: "Labs" },
  { href: "#internship", label: "Internship" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a
          href="#"
          className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] font-mono text-[12px] font-semibold text-[var(--accent)]">
            KM
          </span>
          <span className="hidden sm:inline">{PROFILE.shortName}</span>
          <span className="sm:hidden">Keshaba M.</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.resumePath}
            download="Keshaba_Kumar_Maharana_Resume.pdf"
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-[var(--accent)] px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            <Download className="h-4 w-4" strokeWidth={1.75} />
            <span>Resume PDF</span>
          </a>
        </div>
      </div>

      <nav
        aria-label="Mobile sections"
        className="flex items-center gap-4 overflow-x-auto border-t border-[var(--border-subtle)] px-5 py-2 md:hidden"
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
