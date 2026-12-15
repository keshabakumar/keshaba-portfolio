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
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[#0b0a1f]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a
          href="#"
          className="flex items-center gap-2.5 font-display text-[16px] font-bold tracking-[-0.02em] text-white"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#8b7ff8] to-[#5a46e8] font-mono text-[12px] font-bold text-white shadow-[0_4px_14px_rgba(115,100,247,0.45)]">
            KM
          </span>
          <span className="hidden sm:inline">{PROFILE.shortName}</span>
          <span className="sm:hidden">Keshaba M.</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-[var(--text-secondary)] transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden text-[14px] font-medium text-[var(--text-secondary)] transition-colors hover:text-white sm:inline-block"
          >
            Hire Me
          </a>
          <a
            href={PROFILE.resumePath}
            download="Keshaba_Kumar_Maharana_Resume.pdf"
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-[var(--accent-violet)] px-4 text-[13px] font-semibold text-white shadow-[0_6px_20px_rgba(115,100,247,0.4)] transition-colors hover:bg-[var(--accent-violet-hover)]"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Resume PDF</span>
          </a>
        </div>
      </div>

      <nav
        aria-label="Mobile sections"
        className="flex items-center gap-5 overflow-x-auto border-t border-[var(--border-subtle)] px-5 py-2 md:hidden"
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 text-[13px] font-medium text-[var(--text-secondary)] hover:text-white"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
