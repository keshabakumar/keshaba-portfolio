"use client";

import { useEffect, useRef, useState } from "react";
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
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const project =
    PROJECTS.find((item) => item.id === selectedProjectId) ?? PROJECTS[0];

  const activeSnippet =
    consoleTab === "verify" ? project.showOutput : project.iosConfig;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(activeSnippet);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--lab-bg)] text-[var(--lab-text)] shadow-[0_24px_60px_-20px_rgba(7,5,28,0.85)]">
      {/* Top Window Chrome + Lab Switcher */}
      <div className="flex flex-col gap-3 border-b border-[var(--lab-border)] bg-[var(--lab-surface)] px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex min-w-0 items-center gap-2 text-[12px] font-medium text-[var(--lab-muted)]">
          <Network className="h-4 w-4 shrink-0 text-[var(--accent-sky)]" strokeWidth={1.75} />
          <span className="truncate font-mono text-white">
            cisco-ios-lab-inspector
          </span>
          <span className="text-[#625b9a]">/</span>
          <span className="shrink-0 font-mono text-[11px] text-[var(--accent-gold)]">
            {project.code}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Select network lab topology"
          className="grid w-full grid-cols-3 gap-1 rounded-lg border border-[var(--lab-border)] bg-[var(--lab-bg)] p-1 sm:inline-flex sm:w-auto"
        >
          {PROJECTS.map((item) => {
            const isSelected = item.id === project.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`lab-tab-${item.id}`}
                aria-selected={isSelected}
                aria-controls="lab-inspector-panel"
                onClick={() => {
                  setSelectedProjectId(item.id);
                  setCopied(false);
                }}
                className={`cursor-pointer truncate rounded-md px-2 py-1.5 text-center text-[11px] font-semibold transition-colors sm:px-3 sm:py-1 sm:text-[12px] ${
                  isSelected
                    ? "bg-[var(--accent-violet)] text-white shadow-[0_2px_10px_rgba(115,100,247,0.45)]"
                    : "text-[var(--lab-muted)] hover:text-white"
                }`}
              >
                {item.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Panel */}
      <div
        id="lab-inspector-panel"
        role="tabpanel"
        aria-labelledby={`lab-tab-${project.id}`}
        className="grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Interactive Topology Schematic */}
        <div className="min-w-0 border-b border-[var(--lab-border)] bg-[#0f0c29] p-3.5 sm:p-5 lg:col-span-6 lg:border-r lg:border-b-0">
          <div className="mb-3 flex flex-col gap-0.5 text-[12px] text-[var(--lab-muted)] sm:flex-row sm:items-center sm:justify-between sm:gap-2">
            <span className="font-display font-semibold text-white">
              {project.title}
            </span>
            <span className="shrink-0 font-mono text-[11px] text-[var(--accent-sky)]">
              {project.stack}
            </span>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-[var(--lab-border)] bg-[#09071c]">
            <svg
              viewBox="0 0 420 245"
              className="aspect-[420/245] w-full select-none"
              role="img"
              aria-label={`Network topology schematic for ${project.title}`}
            >
              {/* Subtle Indigo CAD Grid */}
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
                    stroke="rgba(165,180,252,0.07)"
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
                const badgeWidth = Math.max(
                  58,
                  Math.round(link.label.length * 6.2 + 14)
                );

                return (
                  <g key={`${link.from}-${link.to}`}>
                    <line
                      x1={source.x}
                      y1={source.y}
                      x2={target.x}
                      y2={target.y}
                      stroke="#4b4299"
                      strokeWidth="1.6"
                    />
                    <rect
                      x={midX - badgeWidth / 2}
                      y={midY - 9}
                      width={badgeWidth}
                      height="17"
                      rx="4"
                      fill="#120f30"
                      stroke="rgba(165,180,252,0.28)"
                      strokeWidth="0.8"
                    />
                    <text
                      x={midX}
                      y={midY + 2.5}
                      textAnchor="middle"
                      fill="#c4bfe6"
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
                      ? "#8886ff"
                      : "#facc15";

                return (
                  <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                    <rect
                      x="-46"
                      y="-22"
                      width="92"
                      height="44"
                      rx="8"
                      fill="#171340"
                      stroke={strokeColor}
                      strokeWidth="1.35"
                    />
                    <text
                      x="0"
                      y="-4"
                      textAnchor="middle"
                      fill="#ffffff"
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
                      fill="#c4bfe6"
                      fontSize="8.5"
                      fontFamily="var(--font-open-sans), sans-serif"
                    >
                      {node.role}
                    </text>
                    <text
                      x="0"
                      y="19"
                      textAnchor="middle"
                      fill={strokeColor}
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

        {/* CLI Inspector Column */}
        <div className="flex min-w-0 flex-col lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--lab-border)] bg-[var(--lab-surface)] px-3.5 py-2.5 sm:px-5">
            <div className="flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5 shrink-0 text-[var(--accent-sky)]" strokeWidth={1.75} />
              <button
                type="button"
                aria-pressed={consoleTab === "verify"}
                onClick={() => {
                  setConsoleTab("verify");
                  setCopied(false);
                }}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-[11.5px] font-semibold transition-colors sm:text-[12px] ${
                  consoleTab === "verify"
                    ? "bg-[var(--accent-violet)] text-white"
                    : "text-[var(--lab-muted)] hover:text-white"
                }`}
              >
                show output
              </button>
              <button
                type="button"
                aria-pressed={consoleTab === "config"}
                onClick={() => {
                  setConsoleTab("config");
                  setCopied(false);
                }}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-[11.5px] font-semibold transition-colors sm:text-[12px] ${
                  consoleTab === "config"
                    ? "bg-[var(--accent-violet)] text-white"
                    : "text-[var(--lab-muted)] hover:text-white"
                }`}
              >
                IOS config
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--lab-border)] bg-[var(--lab-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-violet)] hover:text-white"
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
          <pre className="tabular-nums min-w-0 flex-1 overflow-x-auto bg-[var(--lab-bg)] p-3.5 font-mono text-[11px] leading-[1.6] text-[#e6e4ff] sm:p-5 sm:text-[12px] sm:leading-[1.65]">
            <code>{activeSnippet}</code>
          </pre>
          <span className="sr-only" aria-live="polite">
            {copied ? "CLI snippet copied to clipboard" : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
