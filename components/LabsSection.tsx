"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Network,
  Terminal,
  Wrench,
} from "lucide-react";
import { LabTopologyInspector } from "@/components/LabTopologyInspector";
import { PROJECTS } from "@/data/portfolio";

export function LabsSection() {
  const [activeProjectId, setActiveProjectId] = useState(PROJECTS[0].id);

  function handleInspectInTerminal(projectId: string) {
    setActiveProjectId(projectId);
    const el = document.getElementById("lab-inspector-root");
    if (el) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      el.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    }
  }

  return (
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
          Practical switching, routing, VPN, and foundational firewall
          topologies simulated and verified in GNS3 and Cisco Packet Tracer.
        </p>
      </div>

      {/* Interactive Topology & CLI Console */}
      <div className="mb-6 sm:mb-7">
        <LabTopologyInspector
          activeProjectId={activeProjectId}
          onSelectProject={setActiveProjectId}
        />
      </div>

      {/* Scannable 2-Column Lab Project Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
        {PROJECTS.map((project) => {
          const isInspecting = project.id === activeProjectId;

          return (
            <article
              key={project.id}
              className={`flex flex-col justify-between rounded-2xl border bg-[var(--bg-surface)] p-4 transition-colors sm:p-5 ${
                isInspecting
                  ? "border-[var(--accent-sky)]/70 shadow-[0_12px_32px_-18px_rgba(56,189,248,0.45)]"
                  : "border-[var(--border-subtle)] hover:border-[var(--accent-violet)]/60"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-[var(--accent-gold)]">
                      {project.code}
                    </span>
                    {project.featured ? (
                      <span className="rounded border border-[var(--accent-gold)]/35 bg-[var(--accent-gold)]/12 px-2 py-0.5 text-[11px] font-semibold text-[#fde047]">
                        Featured
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {project.stack}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-[16px] font-bold leading-[1.35] text-white sm:text-[17px]">
                  {project.title}
                </h3>

                <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                <ul className="mt-3.5 space-y-1.5 border-t border-[var(--border-subtle)] pt-3.5">
                  {project.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-[12.5px] leading-[1.55] text-[var(--text-secondary)] sm:text-[13px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-sky)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/70 p-2.5 text-[12.5px] leading-[1.5] text-[#e2e8f0]">
                    <Wrench
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]"
                      strokeWidth={1.75}
                    />
                    <span>
                      <strong className="font-semibold text-white">
                        Troubleshooting / Failover Test:{" "}
                      </strong>
                      {project.troubleshootingTest}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-4 space-y-3 border-t border-[var(--border-subtle)] pt-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {project.protocols.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#d8d4ff]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Card Actions: Terminal Loop + High-Res PNG + GitHub Lab Repo Slot */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleInspectInTerminal(project.id)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                        isInspecting
                          ? "bg-[var(--accent-violet)] text-white"
                          : "border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] text-white hover:border-[var(--accent-sky)] hover:text-[var(--accent-sky)]"
                      }`}
                    >
                      <Terminal className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Inspect in Terminal &uarr;</span>
                    </button>

                    {project.diagramImage ? (
                      <a
                        href={project.diagramImage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 px-2.5 py-1.5 text-[12px] font-medium text-[var(--accent-sky)] transition-colors hover:border-[var(--accent-sky)] hover:text-white"
                      >
                        <span>Topology PNG</span>
                        <ExternalLink
                          className="h-3 w-3 shrink-0"
                          strokeWidth={1.75}
                        />
                      </a>
                    ) : null}
                  </div>

                  {project.labRepoUrl ? (
                    <a
                      href={project.labRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-periwinkle)] hover:text-white"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Lab Files</span>
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                    </a>
                  ) : (
                    <span
                      title="Link a dedicated GitHub repository containing .pkt / GNS3 topology files, device configs, and lab README via labRepoUrl in data/portfolio.ts"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[var(--border-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>GitHub Lab Repo Slot</span>
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
