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
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[#0b0a1f]/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8 lg:py-3.5">
        <a
          href="#"
          className="flex shrink-0 items-center gap-2.5 font-display text-[15px] font-bold tracking-[-0.02em] text-white sm:text-[16px]"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#8b7ff8] to-[#5a46e8] font-mono text-[12px] font-bold text-white shadow-[0_4px_14px_rgba(115,100,247,0.45)]">
            KM
          </span>
          <span className="hidden min-[380px]:inline sm:hidden">Keshaba M.</span>
          <span className="hidden sm:inline">{PROFILE.shortName}</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-4 md:flex lg:gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[13.5px] font-medium text-[var(--text-secondary)] transition-colors hover:text-white lg:text-[14px]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3 lg:gap-4">
          <a
            href="#contact"
            className="hidden whitespace-nowrap text-[14px] font-medium text-[var(--text-secondary)] transition-colors hover:text-white lg:inline-block"
          >
            Hire Me
          </a>
          <a
            href={PROFILE.resumePath}
            download="Keshaba_Kumar_Maharana_Resume.pdf"
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--accent-violet)] px-3 text-[12.5px] font-semibold text-white shadow-[0_6px_20px_rgba(115,100,247,0.4)] transition-colors hover:bg-[var(--accent-violet-hover)] sm:gap-2 sm:px-4 sm:text-[13px]"
          >
            <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            <span>Resume PDF</span>
          </a>
        </div>
      </div>

      <nav
        aria-label="Mobile sections"
        className="flex items-center justify-between gap-4 overflow-x-auto border-t border-[var(--border-subtle)] px-4 py-2 sm:justify-start sm:gap-6 sm:px-6 md:hidden"
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 text-[12.5px] font-medium text-[var(--text-secondary)] transition-colors hover:text-white sm:text-[13px]"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
