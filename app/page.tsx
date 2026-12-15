import {
  Award,
  Briefcase,
  Cpu,
  Download,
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

      <main className="flex-1">
        {/* ISOMETRIC HERO FRAME */}
        <section className="mx-auto max-w-[1200px] px-4 pt-6 pb-8 sm:px-8 sm:pt-10">
          <div className="iso-hero-frame relative overflow-hidden rounded-3xl border border-[var(--border-strong)] shadow-[0_30px_80px_-20px_rgba(4,2,20,0.9)]">
            {/* Subtle vertical architectural grid lines */}
            <div
              aria-hidden="true"
              className="iso-grid-lines pointer-events-none absolute inset-0"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:gap-8 lg:px-14 lg:py-16">
              {/* Hero Left Column */}
              <div className="min-w-0 lg:col-span-6">
                <p className="mb-3 flex flex-wrap items-center gap-2 text-[13px] font-medium text-[var(--text-secondary)]">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[var(--accent-gold)]"
                    strokeWidth={1.75}
                  />
                  <span>{PROFILE.name}</span>
                  <span className="text-[var(--text-muted)]">&bull;</span>
                  <span className="text-[var(--text-muted)]">
                    {PROFILE.location}
                  </span>
                </p>

                <h1 className="font-display text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-[50px] lg:text-[54px]">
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

                <p className="mt-5 max-w-[520px] text-[15px] leading-[1.7] text-[var(--text-secondary)] sm:text-[15.5px]">
                  {PROFILE.summary}
                </p>

                {/* Crisp Factual Metrics Strip */}
                <div className="mt-7 grid max-w-[480px] grid-cols-3 gap-3 border-y border-[var(--border-subtle)] py-4">
                  <div className="min-w-0">
                    <div className="tabular-nums font-display text-[14px] font-bold text-white sm:text-[15px]">
                      CGPA 7.8 / 10
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)] sm:text-[12px]">
                      B.Tech ECE &apos;26
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="tabular-nums font-display text-[14px] font-bold text-[var(--accent-gold)] sm:text-[15px]">
                      3 Months
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)] sm:text-[12px]">
                      Ollasoftware Intern
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-[14px] font-bold text-[var(--accent-sky)] sm:text-[15px]">
                      CCNA &amp; CCNP
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)] sm:text-[12px]">
                      R&amp;S Trained
                    </div>
                  </div>
                </div>

                {/* Primary Actions matching Template CTA pair */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={PROFILE.resumePath}
                    download="Keshaba_Kumar_Maharana_Resume.pdf"
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--accent-violet)] px-6 text-[14px] font-semibold text-white shadow-[0_10px_26px_rgba(115,100,247,0.48)] transition-colors hover:bg-[var(--accent-violet-hover)]"
                  >
                    <Download className="h-4 w-4" strokeWidth={2} />
                    <span>Download Resume</span>
                  </a>
                  <a
                    href="#labs"
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--accent-periwinkle)]/55 bg-white/[0.03] px-6 text-[14px] font-semibold text-white transition-colors hover:border-white hover:bg-white/[0.08]"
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
        <section className="mx-auto max-w-[1200px] px-5 pt-10 pb-8 sm:px-8">
          <div className="mb-6">
            <h2 className="flex items-center gap-2.5 font-display text-[22px] font-bold tracking-[-0.02em] text-white">
              <Award
                className="h-5 w-5 text-[var(--accent-gold)]"
                strokeWidth={1.75}
              />
              <span>Training &amp; Certification Track</span>
            </h2>
            <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
              Structured progression from enterprise routing and switching into
              perimeter security and automation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-[16px] font-bold text-white">
                      {cert.title}
                    </h3>
                    <span
                      className={`shrink-0 rounded-md px-2.5 py-0.5 text-[12px] font-semibold ${
                        cert.status === "Trained"
                          ? "border border-[#38bdf8]/30 bg-[#38bdf8]/15 text-[#7dd3fc]"
                          : "border border-[#facc15]/30 bg-[#facc15]/12 text-[#fde047]"
                      }`}
                    >
                      {cert.status}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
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
          className="scroll-mt-16 mx-auto max-w-[1200px] px-5 py-10 sm:px-8"
        >
          <div className="mb-6">
            <h2 className="flex items-center gap-2.5 font-display text-[22px] font-bold tracking-[-0.02em] text-white">
              <Network
                className="h-5 w-5 text-[var(--accent-sky)]"
                strokeWidth={1.75}
              />
              <span>Technical Networking Projects &amp; Lab Inspector</span>
            </h2>
            <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
              Practical switching, dynamic routing, and high-availability labs
              configured and validated in Cisco Packet Tracer and GNS3.
            </p>
          </div>

          {/* Interactive Cisco Topology & CLI Console */}
          <div className="mb-7">
            <LabTopologyInspector />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--accent-violet)]/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="font-mono font-semibold text-[var(--accent-gold)]">
                      {project.code}
                    </span>
                    <span className="font-mono text-[var(--text-muted)]">
                      {project.stack}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-[17px] font-bold leading-[1.35] text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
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

                <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                  {project.protocols.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[#d8d4ff]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* INTERNSHIP EXPERIENCE */}
        <section
          id="internship"
          className="scroll-mt-16 mx-auto max-w-[1200px] px-5 py-10 sm:px-8"
        >
          <div className="mb-6">
            <h2 className="flex items-center gap-2.5 font-display text-[22px] font-bold tracking-[-0.02em] text-white">
              <Briefcase
                className="h-5 w-5 text-[var(--accent-periwinkle)]"
                strokeWidth={1.75}
              />
              <span>Internship Experience</span>
            </h2>
            <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
              Hands-on operational exposure across device monitoring, Layer 2–3
              policy enforcement, and incident diagnostics.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-[19px] font-bold text-white">
                  {INTERNSHIP.role}
                </h3>
                <p className="mt-1 text-[15px] font-semibold text-[var(--accent-sky)]">
                  {INTERNSHIP.company}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <div className="tabular-nums text-[14px] font-semibold text-[var(--accent-gold)]">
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
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4"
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
          className="scroll-mt-16 mx-auto max-w-[1200px] px-5 py-10 sm:px-8"
        >
          <div className="mb-6">
            <h2 className="flex items-center gap-2.5 font-display text-[22px] font-bold tracking-[-0.02em] text-white">
              <Cpu
                className="h-5 w-5 text-[var(--accent-gold)]"
                strokeWidth={1.75}
              />
              <span>Technical Competencies</span>
            </h2>
            <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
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
          className="scroll-mt-16 mx-auto max-w-[1200px] px-5 py-10 sm:px-8"
        >
          <div className="mb-6">
            <h2 className="flex items-center gap-2.5 font-display text-[22px] font-bold tracking-[-0.02em] text-white">
              <GraduationCap
                className="h-5 w-5 text-[var(--accent-sky)]"
                strokeWidth={1.75}
              />
              <span>Education</span>
            </h2>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-[18px] font-bold text-white">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
                {EDUCATION.institution}
              </p>
              <p className="mt-0.5 text-[13px] text-[var(--text-muted)]">
                {EDUCATION.affiliation}
              </p>
            </div>

            <div className="flex shrink-0 flex-row items-center gap-4 border-t border-[var(--border-subtle)] pt-4 sm:flex-col sm:items-end sm:gap-1.5 sm:border-t-0 sm:pt-0">
              <div className="tabular-nums font-display text-[15px] font-bold text-white">
                {EDUCATION.period}
              </div>
              <div className="tabular-nums rounded-md border border-[#38bdf8]/30 bg-[#38bdf8]/15 px-3 py-0.5 text-[13px] font-semibold text-[#7dd3fc]">
                CGPA: {EDUCATION.cgpa}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="scroll-mt-16 mx-auto max-w-[1200px] px-5 pt-8 pb-16 sm:px-8"
        >
          <div className="iso-hero-frame relative overflow-hidden rounded-3xl border border-[var(--border-strong)] p-6 sm:p-8">
            <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-[22px] font-bold tracking-[-0.02em] text-white">
                  Get in Touch
                </h2>
                <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
                  Available immediately for entry-level Network Engineer, NOC
                  Engineer, and Network Security roles across India.
                </p>
              </div>
              <a
                href={PROFILE.resumePath}
                download="Keshaba_Kumar_Maharana_Resume.pdf"
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--accent-violet)] px-5 text-[14px] font-semibold text-white shadow-[0_8px_22px_rgba(115,100,247,0.45)] transition-colors hover:bg-[var(--accent-violet-hover)]"
              >
                <Download className="h-4 w-4" strokeWidth={2} />
                <span>Download Fresher Resume</span>
              </a>
            </div>

            <div className="relative z-10 mt-6">
              <ContactActions />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border-subtle)] bg-[#080718]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-2 px-5 py-6 text-[13px] text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8">
          <span>
            &copy; 2026 {PROFILE.name}. Network Infrastructure &amp; Security Portfolio.
          </span>
          <span>Berhampur, Odisha &bull; Open to Relocation</span>
        </div>
      </footer>
    </div>
  );
}
