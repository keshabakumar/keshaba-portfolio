import {
  Award,
  Briefcase,
  Cpu,
  Download,
  ExternalLink,
  GraduationCap,
  MapPin,
  Network,
  ShieldCheck,
} from "lucide-react";
import { ContactActions } from "@/components/ContactActions";
import { IsometricHeroScene } from "@/components/IsometricHeroScene";
import { LabTopologyInspector } from "@/components/LabTopologyInspector";
import { Navbar } from "@/components/Navbar";
import {
  CERTIFICATIONS,
  EDUCATION,
  INTERNSHIP,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Navbar />

      <main className="flex-1 space-y-12 pt-4 pb-14 sm:space-y-16 sm:pt-8 sm:pb-16 lg:space-y-20 lg:pt-10 lg:pb-20">
        {/* ISOMETRIC HERO FRAME */}
        <section className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="iso-hero-frame relative overflow-hidden rounded-2xl border border-[var(--border-strong)] shadow-[0_30px_80px_-20px_rgba(4,2,20,0.9)] sm:rounded-3xl">
            {/* Subtle vertical architectural grid lines */}
            <div
              aria-hidden="true"
              className="iso-grid-lines pointer-events-none absolute inset-0"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 px-5 py-7 sm:gap-10 sm:px-9 sm:py-11 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-14 xl:px-14 xl:py-16">
              {/* Hero Left Column */}
              <div className="min-w-0 lg:col-span-6">
                <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] font-medium text-[var(--text-secondary)] sm:text-[13px]">
                  <span className="inline-flex items-center gap-1.5 text-white">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)] sm:h-4 sm:w-4"
                      strokeWidth={1.75}
                    />
                    <span>{PROFILE.name}</span>
                  </span>
                  <span className="text-[var(--text-muted)]">
                    {PROFILE.location}
                  </span>
                </div>

                <h1 className="font-display text-[clamp(1.85rem,4.8vw,3.15rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white lg:text-[clamp(2.35rem,3.6vw,3.35rem)]">
                  <span className="block">
                    Enterprise{" "}
                    <span className="text-[var(--accent-gold)]">Routing</span>
                  </span>
                  <span className="block">
                    <span className="text-[var(--accent-periwinkle)]">
                      Secure
                    </span>{" "}
                    Networks
                  </span>
                </h1>

                <p className="mt-4 max-w-[540px] text-[14.5px] leading-[1.68] text-[var(--text-secondary)] sm:mt-5 sm:text-[15.5px]">
                  {PROFILE.summary}
                </p>

                {/* Crisp Factual Metrics Strip */}
                <div className="mt-6 grid grid-cols-1 gap-2.5 border-y border-[var(--border-subtle)] py-4 min-[420px]:grid-cols-3 min-[420px]:gap-3 sm:mt-7 sm:max-w-[490px] sm:gap-4">
                  <div className="flex min-w-0 items-baseline justify-between gap-2 min-[420px]:block">
                    <div className="tabular-nums font-display text-[14px] font-bold text-white sm:text-[15px]">
                      CGPA 7.8 / 10
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)] min-[420px]:mt-0.5 sm:text-[12px]">
                      B.Tech ECE &apos;26
                    </div>
                  </div>
                  <div className="flex min-w-0 items-baseline justify-between gap-2 min-[420px]:block">
                    <div className="tabular-nums font-display text-[14px] font-bold text-[var(--accent-gold)] sm:text-[15px]">
                      3 Months
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)] min-[420px]:mt-0.5 sm:text-[12px]">
                      Ollasoftware Intern
                    </div>
                  </div>
                  <div className="flex min-w-0 items-baseline justify-between gap-2 min-[420px]:block">
                    <div className="font-display text-[14px] font-bold text-[var(--accent-sky)] sm:text-[15px]">
                      CCNA &amp; CCNP
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)] min-[420px]:mt-0.5 sm:text-[12px]">
                      R&amp;S Trained
                    </div>
                  </div>
                </div>

                {/* Primary Actions matching Template CTA pair */}
                <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap sm:mt-8 sm:gap-3.5">
                  <a
                    href={PROFILE.resumePath}
                    download="Keshaba_Kumar_Maharana_Resume.pdf"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--accent-violet)] px-5 text-[14px] font-semibold text-white shadow-[0_10px_26px_rgba(115,100,247,0.48)] transition-colors hover:bg-[var(--accent-violet-hover)] sm:px-6"
                  >
                    <Download className="h-4 w-4 shrink-0" strokeWidth={2} />
                    <span>Download Resume</span>
                  </a>
                  <a
                    href="#labs"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[var(--accent-periwinkle)]/55 bg-white/[0.03] px-5 text-[14px] font-semibold text-white transition-colors hover:border-white hover:bg-white/[0.08] sm:px-6"
                  >
                    <span>Inspect Labs</span>
                  </a>
                </div>
              </div>

              {/* Hero Right Column: Isometric 3D Network UI Scene */}
              <div className="min-w-0 lg:col-span-6">
                <IsometricHeroScene />
              </div>
            </div>
          </div>
        </section>

        {/* TRAINING & CERTIFICATIONS */}
        <section className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-5 sm:mb-6">
            <h2 className="flex items-center gap-2.5 font-display text-[20px] font-bold tracking-[-0.02em] text-white sm:text-[22px]">
              <Award
                className="h-5 w-5 shrink-0 text-[var(--accent-gold)]"
                strokeWidth={1.75}
              />
              <span>Training &amp; Certification Track</span>
            </h2>
            <p className="mt-1 text-[13.5px] text-[var(--text-secondary)] sm:text-[14px]">
              Core enterprise routing and switching training complemented by
              foundational firewall lab exposure.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert, index) => (
              <div
                key={cert.id}
                className={`flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)] ${
                  index === CERTIFICATIONS.length - 1
                    ? "md:col-span-2 lg:col-span-1"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-[15.5px] font-bold text-white sm:text-[16px]">
                      {cert.title}
                    </h3>
                    <span
                      className={`shrink-0 rounded-md px-2.5 py-0.5 text-[11.5px] font-semibold sm:text-[12px] ${
                        cert.status === "Trained"
                          ? "border border-[#38bdf8]/30 bg-[#38bdf8]/15 text-[#7dd3fc]"
                          : "border border-[#a5b4fc]/35 bg-[#a5b4fc]/15 text-[#c7d2fe]"
                      }`}
                    >
                      {cert.status}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[var(--text-secondary)] sm:text-[14px]">
                    {cert.scope}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* LAB PROJECTS & INTERACTIVE CISCO INSPECTOR */}
        <section
          id="labs"
          className="scroll-mt-24 mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:scroll-mt-20 lg:px-8"
        >
          <div className="mb-5 sm:mb-6">
            <h2 className="flex items-center gap-2.5 font-display text-[20px] font-bold tracking-[-0.02em] text-white sm:text-[22px]">
              <Network
                className="h-5 w-5 shrink-0 text-[var(--accent-sky)]"
                strokeWidth={1.75}
              />
              <span>Technical Networking Projects &amp; Lab Inspector</span>
            </h2>
            <p className="mt-1 text-[13.5px] text-[var(--text-secondary)] sm:text-[14px]">
              Practical switching, dynamic routing, and high-availability labs
              configured and validated in Cisco Packet Tracer and GNS3.
            </p>
          </div>

          {/* Interactive Cisco Topology & CLI Console */}
          <div className="mb-6 sm:mb-7">
            <LabTopologyInspector />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent-violet)]/60 sm:p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                    <span className="font-mono font-semibold text-[var(--accent-gold)]">
                      {project.code}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)] sm:text-[12px]">
                      {project.stack}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-[16.5px] font-bold leading-[1.35] text-white sm:text-[17px]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[var(--text-secondary)] sm:text-[14px]">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                    {project.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[13px] leading-[1.55] text-[var(--text-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-sky)]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 space-y-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.protocols.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[#d8d4ff]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project.diagramImage ? (
                    <a
                      href={project.diagramImage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--accent-sky)] transition-colors hover:text-white"
                    >
                      <span>View High-Res Topology PNG</span>
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* INTERNSHIP EXPERIENCE */}
        <section
          id="internship"
          className="scroll-mt-24 mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:scroll-mt-20 lg:px-8"
        >
          <div className="mb-5 sm:mb-6">
            <h2 className="flex items-center gap-2.5 font-display text-[20px] font-bold tracking-[-0.02em] text-white sm:text-[22px]">
              <Briefcase
                className="h-5 w-5 shrink-0 text-[var(--accent-periwinkle)]"
                strokeWidth={1.75}
              />
              <span>Internship Experience</span>
            </h2>
            <p className="mt-1 text-[13.5px] text-[var(--text-secondary)] sm:text-[14px]">
              Hands-on operational exposure across device monitoring, Layer 2–3
              policy enforcement, and incident diagnostics.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-[17.5px] font-bold text-white sm:text-[19px]">
                  {INTERNSHIP.role}
                </h3>
                <p className="mt-1 text-[14.5px] font-semibold text-[var(--accent-sky)] sm:text-[15px]">
                  {INTERNSHIP.company}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <div className="tabular-nums text-[13.5px] font-semibold text-[var(--accent-gold)] sm:text-[14px]">
                  {INTERNSHIP.duration}
                </div>
                <div className="mt-0.5 font-mono text-[12px] text-[var(--text-muted)]">
                  {INTERNSHIP.location} &bull; ID: {INTERNSHIP.internId}
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {INTERNSHIP.responsibilities.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4 sm:p-5"
                >
                  <h4 className="flex items-center gap-2 font-display text-[14px] font-bold text-white">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-[var(--accent-sky)]"
                      strokeWidth={1.75}
                    />
                    <span>{item.title}</span>
                  </h4>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TECHNICAL COMPETENCIES */}
        <section
          id="skills"
          className="scroll-mt-24 mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:scroll-mt-20 lg:px-8"
        >
          <div className="mb-5 sm:mb-6">
            <h2 className="flex items-center gap-2.5 font-display text-[20px] font-bold tracking-[-0.02em] text-white sm:text-[22px]">
              <Cpu
                className="h-5 w-5 shrink-0 text-[var(--accent-gold)]"
                strokeWidth={1.75}
              />
              <span>Technical Competencies</span>
            </h2>
            <p className="mt-1 text-[13.5px] text-[var(--text-secondary)] sm:text-[14px]">
              Protocols, security controls, diagnostic utilities, and engineering
              foundations practiced in lab and internship environments.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)]"
              >
                <h3 className="font-display text-[15px] font-bold text-white">
                  {group.category}
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-1 text-[12.5px] text-[var(--text-secondary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section
          id="education"
          className="scroll-mt-24 mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:scroll-mt-20 lg:px-8"
        >
          <div className="mb-5 sm:mb-6">
            <h2 className="flex items-center gap-2.5 font-display text-[20px] font-bold tracking-[-0.02em] text-white sm:text-[22px]">
              <GraduationCap
                className="h-5 w-5 shrink-0 text-[var(--accent-sky)]"
                strokeWidth={1.75}
              />
              <span>Education</span>
            </h2>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h3 className="font-display text-[17px] font-bold text-white sm:text-[18px]">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-[14px] text-[var(--text-secondary)] sm:text-[15px]">
                {EDUCATION.institution}
              </p>
              <p className="mt-0.5 text-[12.5px] text-[var(--text-muted)] sm:text-[13px]">
                {EDUCATION.affiliation}
              </p>
            </div>

            <div className="flex shrink-0 flex-row items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4 sm:flex-col sm:items-end sm:justify-start sm:gap-1.5 sm:border-t-0 sm:pt-0">
              <div className="tabular-nums font-display text-[14.5px] font-bold text-white sm:text-[15px]">
                {EDUCATION.period}
              </div>
              <div className="tabular-nums rounded-md border border-[#38bdf8]/30 bg-[#38bdf8]/15 px-3 py-0.5 text-[12.5px] font-semibold text-[#7dd3fc] sm:text-[13px]">
                CGPA: {EDUCATION.cgpa}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="scroll-mt-24 mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:scroll-mt-20 lg:px-8"
        >
          <div className="iso-hero-frame relative overflow-hidden rounded-2xl border border-[var(--border-strong)] p-5 sm:rounded-3xl sm:p-8">
            <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center sm:pb-6">
              <div>
                <h2 className="font-display text-[20px] font-bold tracking-[-0.02em] text-white sm:text-[22px]">
                  Get in Touch
                </h2>
                <p className="mt-1 text-[13.5px] text-[var(--text-secondary)] sm:text-[14px]">
                  Available immediately for entry-level Network Engineer, NOC
                  Engineer, and Network Security roles across India.
                </p>
              </div>
              <a
                href={PROFILE.resumePath}
                download="Keshaba_Kumar_Maharana_Resume.pdf"
                className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--accent-violet)] px-5 text-[14px] font-semibold text-white shadow-[0_8px_22px_rgba(115,100,247,0.45)] transition-colors hover:bg-[var(--accent-violet-hover)] sm:w-auto"
              >
                <Download className="h-4 w-4 shrink-0" strokeWidth={2} />
                <span>Download Fresher Resume</span>
              </a>
            </div>

            <div className="relative z-10 mt-5 sm:mt-6">
              <ContactActions />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border-subtle)] bg-[#080718]">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start justify-between gap-2 px-4 py-6 text-[12.5px] text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-6 sm:text-[13px] lg:px-8">
          <span>
            &copy; 2026 {PROFILE.name}. Network Infrastructure &amp; Security Portfolio.
          </span>
          <span>Berhampur, Odisha &bull; Open to Relocation</span>
        </div>
      </footer>
    </div>
  );
}
