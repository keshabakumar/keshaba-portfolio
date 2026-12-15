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
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <div className="mx-auto max-w-[1160px] px-5 py-12 sm:px-8 lg:py-16">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="min-w-0 lg:col-span-5">
                <p className="mb-3 flex items-center gap-2 text-[13px] font-medium text-[var(--text-secondary)]">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[var(--accent)]"
                    strokeWidth={1.6}
                  />
                  <span>{PROFILE.location}</span>
                </p>

                <h1 className="text-[31px] font-semibold leading-[1.12] tracking-[-0.028em] text-[var(--text-primary)] sm:text-[44px]">
                  {PROFILE.name}
                </h1>

                <p className="mt-3 text-[17px] font-medium leading-[1.4] text-[var(--accent)] sm:text-[18px]">
                  {PROFILE.headline}
                </p>

                <p className="mt-5 text-[15px] leading-[1.65] text-[var(--text-secondary)]">
                  {PROFILE.summary}
                </p>

                {/* Crisp Factual Metrics Strip */}
                <div className="mt-7 grid grid-cols-3 gap-2 border-y border-[var(--border-subtle)] py-4 sm:gap-3">
                  <div className="min-w-0">
                    <div className="tabular-nums text-[14px] font-semibold text-[var(--text-primary)] sm:text-[15px]">
                      CGPA 7.8 / 10
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)] sm:text-[12px]">
                      B.Tech ECE &apos;26
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="tabular-nums text-[14px] font-semibold text-[var(--text-primary)] sm:text-[15px]">
                      3 Months
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)] sm:text-[12px]">
                      Ollasoftware Intern
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-[var(--text-primary)] sm:text-[15px]">
                      CCNA &amp; CCNP
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)] sm:text-[12px]">
                      R&amp;S Trained
                    </div>
                  </div>
                </div>

                {/* Primary Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={PROFILE.resumePath}
                    download="Keshaba_Kumar_Maharana_Resume.pdf"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.75} />
                    <span>Download Resume PDF</span>
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-[14px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <span>Contact Details</span>
                  </a>
                </div>
              </div>

              {/* Interactive Dark-Ink Cisco Topology & CLI Console */}
              <div className="min-w-0 lg:col-span-7">
                <LabTopologyInspector />
              </div>
            </div>
          </div>
        </section>

        {/* TRAINING & CERTIFICATIONS */}
        <section className="mx-auto max-w-[1160px] px-5 pt-14 pb-8 sm:px-8">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-[22px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                <Award
                  className="h-5 w-5 text-[var(--accent)]"
                  strokeWidth={1.6}
                />
                <span>Training &amp; Certification Track</span>
              </h2>
              <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
                Structured progression from enterprise routing and switching into
                perimeter security and automation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 text-[12px] font-medium ${
                        cert.status === "Trained"
                          ? "border border-[#0369a1]/20 bg-[#e0f2fe] text-[#0369a1]"
                          : "border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {cert.status}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[14px] leading-[1.55] text-[var(--text-secondary)]">
                    {cert.scope}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* LAB PROJECTS */}
        <section
          id="labs"
          className="scroll-mt-16 mx-auto max-w-[1160px] px-5 py-10 sm:px-8"
        >
          <div className="mb-6">
            <h2 className="flex items-center gap-2 text-[22px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
              <Network
                className="h-5 w-5 text-[var(--accent)]"
                strokeWidth={1.6}
              />
              <span>Technical Networking Projects</span>
            </h2>
            <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
              Practical switching, dynamic routing, and high-availability labs
              configured and validated in Cisco Packet Tracer and GNS3.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--border-strong)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="font-mono font-medium text-[var(--accent)]">
                      {project.code}
                    </span>
                    <span className="font-mono text-[var(--text-muted)]">
                      {project.stack}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-[17px] font-semibold leading-[1.35] text-[var(--text-primary)]">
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
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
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
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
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
          className="scroll-mt-16 mx-auto max-w-[1160px] px-5 py-10 sm:px-8"
        >
          <div className="mb-6">
            <h2 className="flex items-center gap-2 text-[22px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
              <Briefcase
                className="h-5 w-5 text-[var(--accent)]"
                strokeWidth={1.6}
              />
              <span>Internship Experience</span>
            </h2>
            <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
              Hands-on operational exposure across device monitoring, Layer 2–3
              policy enforcement, and incident diagnostics.
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-[19px] font-semibold text-[var(--text-primary)]">
                  {INTERNSHIP.role}
                </h3>
                <p className="mt-1 text-[15px] font-medium text-[var(--accent)]">
                  {INTERNSHIP.company}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <div className="tabular-nums text-[14px] font-medium text-[var(--text-primary)]">
                  {INTERNSHIP.duration}
                </div>
                <div className="mt-0.5 font-mono text-[12px] text-[var(--text-muted)]">
                  {INTERNSHIP.location} • ID: {INTERNSHIP.internId}
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              {INTERNSHIP.responsibilities.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4"
                >
                  <h4 className="flex items-center gap-2 text-[14px] font-semibold text-[var(--text-primary)]">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-[var(--accent)]"
                      strokeWidth={1.6}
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
          className="scroll-mt-16 mx-auto max-w-[1160px] px-5 py-10 sm:px-8"
        >
          <div className="mb-6">
            <h2 className="flex items-center gap-2 text-[22px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
              <Cpu
                className="h-5 w-5 text-[var(--accent)]"
                strokeWidth={1.6}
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
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
                  {group.category}
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1 text-[13px] text-[var(--text-secondary)]"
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
          className="scroll-mt-16 mx-auto max-w-[1160px] px-5 py-10 sm:px-8"
        >
          <div className="mb-6">
            <h2 className="flex items-center gap-2 text-[22px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
              <GraduationCap
                className="h-5 w-5 text-[var(--accent)]"
                strokeWidth={1.6}
              />
              <span>Education</span>
            </h2>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
                {EDUCATION.institution}
              </p>
              <p className="mt-0.5 text-[13px] text-[var(--text-muted)]">
                {EDUCATION.affiliation}
              </p>
            </div>

            <div className="flex shrink-0 flex-row gap-6 border-t border-[var(--border-subtle)] pt-4 sm:flex-col sm:items-end sm:gap-1 sm:border-t-0 sm:pt-0">
              <div className="tabular-nums text-[15px] font-semibold text-[var(--text-primary)]">
                {EDUCATION.period}
              </div>
              <div className="tabular-nums rounded-md border border-[#0369a1]/20 bg-[#e0f2fe] px-2.5 py-0.5 text-[13px] font-medium text-[#0369a1]">
                CGPA: {EDUCATION.cgpa}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="scroll-mt-16 mx-auto max-w-[1160px] px-5 pt-8 pb-16 sm:px-8"
        >
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-[22px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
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
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                <Download className="h-4 w-4" strokeWidth={1.75} />
                <span>Download Fresher Resume</span>
              </a>
            </div>

            <div className="mt-6">
              <ContactActions />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-2 px-5 py-6 text-[13px] text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8">
          <span>
            &copy; 2026 {PROFILE.name}. Built with Next.js and Tailwind CSS.
          </span>
          <span>
            Berhampur, Odisha &bull; Ready for GitHub &amp; Vercel deployment
          </span>
        </div>
      </footer>
    </div>
  );
}
