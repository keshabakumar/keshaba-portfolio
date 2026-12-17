"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Network, Server, Terminal } from "lucide-react";
import { PROJECTS, type LabNode } from "@/data/portfolio";

type ConsoleTab = "verify" | "config";

function getNodeById(nodes: LabNode[], id: string): LabNode | undefined {
  return nodes.find((node) => node.id === id);
}

export function LabTopologyInspector() {
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS[0].id);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>("all");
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

  const visibleDevices =
    selectedDeviceId === "all"
      ? project.devices
      : project.devices.filter((device) => device.nodeId === selectedDeviceId);

  const activeDevices =
    visibleDevices.length > 0 ? visibleDevices : project.devices;

  const combinedCopyText = activeDevices
    .map((device) => {
      const snippet =
        consoleTab === "verify" ? device.showOutput : device.iosConfig;
      return `! === ${device.name} (${device.role}) [${device.address}] ===\n${snippet}`;
    })
    .join("\n\n");

  function handleSelectDevice(nodeId: string) {
    setSelectedDeviceId((prev) => (prev === nodeId ? "all" : nodeId));
    setCopied(false);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(combinedCopyText);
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
          <Network
            className="h-4 w-4 shrink-0 text-[var(--accent-sky)]"
            strokeWidth={1.75}
          />
          <span className="truncate font-mono text-white">
            network-lab-inspector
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
                  setSelectedDeviceId("all");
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
        {/* Interactive Topology Schematic + Device Scope Selector */}
        <div className="flex min-w-0 flex-col justify-between border-b border-[var(--lab-border)] bg-[#0f0c29] p-3.5 sm:p-5 lg:col-span-6 lg:border-r lg:border-b-0">
          <div>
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
                viewBox={`0 0 420 ${project.viewBoxHeight ?? 245}`}
                style={{ aspectRatio: `420 / ${project.viewBoxHeight ?? 245}` }}
                className="w-full select-none"
                role="img"
                aria-label={`Interactive network topology schematic for ${project.title}. Click any device to filter its configuration and output.`}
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
                <rect
                  width="420"
                  height={project.viewBoxHeight ?? 245}
                  fill="url(#lab-grid)"
                />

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

                {/* Clickable Topology Nodes */}
                {project.nodes.map((node) => {
                  const strokeColor =
                    node.kind === "firewall"
                      ? "#fb7185"
                      : node.kind === "router"
                        ? "#38bdf8"
                        : node.kind === "switch"
                          ? "#8886ff"
                          : node.kind === "isp"
                            ? "#94a3b8"
                            : "#facc15";
                  const isNodeSelected = selectedDeviceId === node.id;

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isNodeSelected}
                      aria-label={`Inspect ${node.label} (${node.role})`}
                      onClick={() => handleSelectDevice(node.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          handleSelectDevice(node.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      {isNodeSelected ? (
                        <rect
                          x="-50"
                          y="-26"
                          width="100"
                          height="52"
                          rx="10"
                          fill="none"
                          stroke={strokeColor}
                          strokeOpacity="0.45"
                          strokeWidth="2"
                        />
                      ) : null}
                      <rect
                        x="-46"
                        y="-22"
                        width="92"
                        height="44"
                        rx="8"
                        fill={isNodeSelected ? "#241d5e" : "#171340"}
                        stroke={strokeColor}
                        strokeWidth={isNodeSelected ? "2" : "1.35"}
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

          {/* Device Filter Strip */}
          <div className="mt-3.5">
            <div className="mb-2 flex items-center justify-between gap-2 text-[11.5px] text-[var(--lab-muted)]">
              <span className="flex items-center gap-1.5 font-medium">
                <Server className="h-3.5 w-3.5 text-[var(--accent-sky)]" strokeWidth={1.75} />
                <span>Device Scope ({project.devices.length} devices)</span>
              </span>
              <span className="hidden text-[11px] sm:inline">
                Click a node or pill to filter
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                aria-pressed={selectedDeviceId === "all"}
                onClick={() => {
                  setSelectedDeviceId("all");
                  setCopied(false);
                }}
                className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                  selectedDeviceId === "all"
                    ? "border-[var(--accent-violet)] bg-[var(--accent-violet)] text-white"
                    : "border-[var(--lab-border)] bg-[#141036] text-[var(--lab-muted)] hover:border-[var(--border-strong)] hover:text-white"
                }`}
              >
                All ({project.devices.length})
              </button>

              {project.nodes.map((node) => {
                const isSelected = selectedDeviceId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectDevice(node.id)}
                    className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      isSelected
                        ? "border-[var(--accent-sky)] bg-[#1a2952] text-[var(--accent-sky)]"
                        : "border-[var(--lab-border)] bg-[#141036] text-[var(--lab-muted)] hover:border-[var(--border-strong)] hover:text-white"
                    }`}
                  >
                    {node.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* CLI Inspector Column */}
        <div className="flex min-w-0 flex-col lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--lab-border)] bg-[var(--lab-surface)] px-3.5 py-2.5 sm:px-5">
            <div className="flex items-center gap-1.5">
              <Terminal
                className="h-3.5 w-3.5 shrink-0 text-[var(--accent-sky)]"
                strokeWidth={1.75}
              />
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
                device config
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--lab-border)] bg-[var(--lab-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-violet)] hover:text-white"
            >
              {copied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-emerald-400"
                    strokeWidth={1.75}
                  />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>
                    {selectedDeviceId === "all" ? "Copy All" : "Copy CLI"}
                  </span>
                </>
              )}
            </button>
          </div>

          {/* Per-Device Monospace Configurations / Show Outputs */}
          <div className="max-h-[430px] min-w-0 flex-1 divide-y divide-[var(--lab-border)] overflow-y-auto bg-[var(--lab-bg)] lg:h-[430px]">
            {activeDevices.map((device) => {
              const snippet =
                consoleTab === "verify" ? device.showOutput : device.iosConfig;

              return (
                <div key={device.nodeId} className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--lab-border)]/70 bg-[#120f30] px-3.5 py-2 sm:px-5">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="font-mono text-[11.5px] font-semibold text-[var(--accent-gold)]">
                        {device.name}
                      </span>
                      <span className="text-[11px] text-[var(--lab-muted)]">
                        &bull; {device.role}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--accent-sky)]">
                      {device.address}
                    </span>
                  </div>

                  <pre className="tabular-nums min-w-0 overflow-x-auto p-3.5 font-mono text-[11px] leading-[1.6] text-[#e6e4ff] sm:px-5 sm:py-3.5 sm:text-[12px] sm:leading-[1.65]">
                    <code>{snippet}</code>
                  </pre>
                </div>
              );
            })}
          </div>
          <span className="sr-only" aria-live="polite">
            {copied ? "CLI snippet copied to clipboard" : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
