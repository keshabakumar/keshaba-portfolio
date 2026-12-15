"use client";

import { useState } from "react";
import { Check, Copy, Network, Terminal } from "lucide-react";
import { PROJECTS, type LabNode } from "@/data/portfolio";

type ConsoleTab = "verify" | "config";

function getNodeById(nodes: LabNode[], id: string): LabNode | undefined {
  return nodes.find((node) => node.id === id);
}

export function LabTopologyInspector() {
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS[0].id);
  const [consoleTab, setConsoleTab] = useState<ConsoleTab>("verify");
  const [copied, setCopied] = useState(false);

  const project =
    PROJECTS.find((item) => item.id === selectedProjectId) ?? PROJECTS[0];

  const activeSnippet =
    consoleTab === "verify" ? project.showOutput : project.iosConfig;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(activeSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-2xl border border-[#1f2937] bg-[var(--lab-bg)] text-[var(--lab-text)] shadow-[0_18px_40px_-24px_rgba(11,13,20,0.45)]">
      {/* Top Window Chrome + Lab Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--lab-border)] bg-[var(--lab-surface)] px-4 py-3">
        <div className="flex items-center gap-2 text-[12px] font-medium text-[var(--lab-muted)]">
          <Network className="h-4 w-4 text-[var(--lab-accent)]" strokeWidth={1.6} />
          <span className="font-mono text-[var(--lab-text)]">
            cisco-ios-lab-inspector
          </span>
          <span className="hidden text-[#475569] sm:inline">/</span>
          <span className="hidden font-mono text-[11px] text-[var(--lab-muted)] sm:inline">
            {project.code}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Select network lab topology"
          className="flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-[var(--lab-border)] bg-[var(--lab-bg)] p-1"
        >
          {PROJECTS.map((item) => {
            const isSelected = item.id === project.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedProjectId(item.id);
                  setCopied(false);
                }}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors ${
                  isSelected
                    ? "bg-[#1e293b] text-[var(--lab-accent)]"
                    : "text-[var(--lab-muted)] hover:text-white"
                }`}
              >
                {item.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Topology Schematic */}
      <div className="border-b border-[var(--lab-border)] bg-[#0b0e16] px-4 py-4">
        <div className="mb-2 flex flex-col gap-0.5 text-[12px] text-[var(--lab-muted)] sm:flex-row sm:items-center sm:justify-between sm:gap-2">
          <span className="font-medium text-slate-200">{project.title}</span>
          <span className="shrink-0 font-mono text-[11px] text-[var(--lab-accent)]">
            {project.stack}
          </span>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-[var(--lab-border)] bg-[#090b11]">
          <svg
            viewBox="0 0 420 245"
            className="h-[220px] w-full select-none"
            role="img"
            aria-label={`Network topology schematic for ${project.title}`}
          >
            {/* Subtle CAD Grid */}
            <defs>
              <pattern
                id="lab-grid"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="rgba(148,163,184,0.06)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="420" height="245" fill="url(#lab-grid)" />

            {/* Topology Links */}
            {project.links.map((link) => {
              const source = getNodeById(project.nodes, link.from);
              const target = getNodeById(project.nodes, link.to);
              if (!source || !target) return null;
              const midX = (source.x + target.x) / 2;
              const midY = (source.y + target.y) / 2;

              return (
                <g key={`${link.from}-${link.to}`}>
                  <line
                    x1={source.x}
                    y1={source.y}
                    x2={target.x}
                    y2={target.y}
                    stroke="#334155"
                    strokeWidth="1.5"
                  />
                  <rect
                    x={midX - 37}
                    y={midY - 9}
                    width="74"
                    height="17"
                    rx="4"
                    fill="#0b0d14"
                    stroke="rgba(148,163,184,0.22)"
                    strokeWidth="0.8"
                  />
                  <text
                    x={midX}
                    y={midY + 2.5}
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="8.5"
                    fontFamily="var(--font-geist-mono), monospace"
                  >
                    {link.label}
                  </text>
                </g>
              );
            })}

            {/* Topology Nodes */}
            {project.nodes.map((node) => {
              const strokeColor =
                node.kind === "router"
                  ? "#38bdf8"
                  : node.kind === "switch"
                    ? "#64748b"
                    : "#475569";

              return (
                <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                  <rect
                    x="-46"
                    y="-22"
                    width="92"
                    height="44"
                    rx="7"
                    fill="#111622"
                    stroke={strokeColor}
                    strokeWidth="1.25"
                  />
                  <text
                    x="0"
                    y="-4"
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="10.5"
                    fontWeight="600"
                    fontFamily="var(--font-geist-mono), monospace"
                  >
                    {node.label}
                  </text>
                  <text
                    x="0"
                    y="9"
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="8.5"
                    fontFamily="var(--font-geist-sans), sans-serif"
                  >
                    {node.role}
                  </text>
                  <text
                    x="0"
                    y="19"
                    textAnchor="middle"
                    fill="#38bdf8"
                    fontSize="7.8"
                    fontFamily="var(--font-geist-mono), monospace"
                  >
                    {node.subnet}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* CLI Inspector Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--lab-border)] bg-[var(--lab-surface)] px-4 py-2">
        <div className="flex items-center gap-1.5">
          <Terminal className="h-3.5 w-3.5 text-[var(--lab-muted)]" strokeWidth={1.6} />
          <button
            type="button"
            onClick={() => {
              setConsoleTab("verify");
              setCopied(false);
            }}
            className={`cursor-pointer rounded px-2 py-1 text-[12px] font-medium transition-colors ${
              consoleTab === "verify"
                ? "bg-[#1e293b] text-white"
                : "text-[var(--lab-muted)] hover:text-slate-200"
            }`}
          >
            show output
          </button>
          <button
            type="button"
            onClick={() => {
              setConsoleTab("config");
              setCopied(false);
            }}
            className={`cursor-pointer rounded px-2 py-1 text-[12px] font-medium transition-colors ${
              consoleTab === "config"
                ? "bg-[#1e293b] text-white"
                : "text-[var(--lab-muted)] hover:text-slate-200"
            }`}
          >
            IOS config
          </button>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[var(--lab-border)] bg-[var(--lab-bg)] px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" strokeWidth={1.75} />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>Copy CLI</span>
            </>
          )}
        </button>
      </div>

      {/* Monospace CLI Output */}
      <pre className="tabular-nums overflow-x-auto bg-[var(--lab-bg)] p-4 font-mono text-[12px] leading-[1.6] text-slate-200">
        <code>{activeSnippet}</code>
      </pre>
    </div>
  );
}
