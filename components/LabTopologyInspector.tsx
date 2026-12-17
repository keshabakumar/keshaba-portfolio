"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, Network, Server, Terminal } from "lucide-react";
import { PROJECTS, type LabNode } from "@/data/portfolio";

type ConsoleTab = "verify" | "config";

const NODE_ICONS: Record<LabNode["kind"], string> = {
  isp: "/icons/isp.png",
  cloud: "/icons/cloud.png",
  firewall: "/icons/firewall.png",
  router: "/icons/router.png",
  l3: "/icons/l3-switch.png",
  switch: "/icons/switch.png",
  server: "/icons/server.png",
  host: "/icons/pc.png",
};

function getNodeById(nodes: LabNode[], id: string): LabNode | undefined {
  return nodes.find((node) => node.id === id);
}

function getBoxExitDistance(dx: number, dy: number, goingRightOrDown: boolean): number {
  const halfW = 44;
  const halfH = goingRightOrDown
    ? dy >= 0
      ? 31
      : 24
    : dy <= 0
      ? 31
      : 24;
  const tx = Math.abs(dx) > 1e-3 ? halfW / Math.abs(dx) : Number.POSITIVE_INFINITY;
  const ty = Math.abs(dy) > 1e-3 ? halfH / Math.abs(dy) : Number.POSITIVE_INFINITY;
  return Math.min(tx, ty);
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
      <div className="flex flex-col gap-3 border-b border-[var(--lab-border)] bg-[var(--lab-surface)] px-3.5 py-3 sm:px-5">
        <div className="flex min-w-0 items-center justify-between gap-2 text-[12px] font-medium text-[var(--lab-muted)]">
          <div className="flex min-w-0 items-center gap-2">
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
          <span className="hidden font-mono text-[11px] text-[var(--lab-muted)] sm:inline">
            {PROJECTS.length} Real-World Topologies
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Select network lab topology"
          className="flex flex-wrap gap-1 rounded-lg border border-[var(--lab-border)] bg-[var(--lab-bg)] p-1"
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
            <div className="mb-3 flex flex-col gap-1 text-[12px] text-[var(--lab-muted)] sm:flex-row sm:items-center sm:justify-between sm:gap-2">
              <span className="font-display font-semibold text-white">
                {project.title}
              </span>
              <div className="flex shrink-0 items-center gap-2.5">
                <span className="font-mono text-[11px] text-[var(--accent-sky)]">
                  {project.stack}
                </span>
                {project.diagramImage ? (
                  <a
                    href={project.diagramImage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-[var(--lab-border)] bg-[#171340] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#e2e8f0] transition-colors hover:border-[var(--accent-sky)] hover:text-white"
                  >
                    <span>PNG</span>
                    <ExternalLink className="h-2.5 w-2.5" strokeWidth={1.8} />
                  </a>
                ) : null}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-[var(--lab-border)] bg-[#09071c]">
              <svg
                viewBox={`0 0 ${project.viewBoxWidth ?? 480} ${project.viewBoxHeight ?? 305}`}
                style={{
                  aspectRatio: `${project.viewBoxWidth ?? 480} / ${project.viewBoxHeight ?? 305}`,
                }}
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
                  width={project.viewBoxWidth ?? 480}
                  height={project.viewBoxHeight ?? 305}
                  fill="url(#lab-grid)"
                />

                {/* Topology Links + Source/Destination Interface IDs */}
                {project.links.map((link) => {
                  const source = getNodeById(project.nodes, link.from);
                  const target = getNodeById(project.nodes, link.to);
                  if (!source || !target) return null;

                  const dx = target.x - source.x;
                  const dy = target.y - source.y;
                  const len = Math.hypot(dx, dy) || 1;
                  const ux = dx / len;
                  const uy = dy / len;

                  const startOff = getBoxExitDistance(ux, uy, true);
                  const endOff = getBoxExitDistance(ux, uy, false);

                  const sx = source.x + ux * startOff;
                  const sy = source.y + uy * startOff;
                  const ex = target.x - ux * endOff;
                  const ey = target.y - uy * endOff;
                  const visibleLen = Math.max(0, Math.hypot(ex - sx, ey - sy));

                  const pt = (ratio: number) => ({
                    x: sx + (ex - sx) * ratio,
                    y: sy + (ey - sy) * ratio,
                  });

                  const offEnd = Math.min(16, visibleLen * 0.22);
                  const pFrom = {
                    x: sx + ux * offEnd,
                    y: sy + uy * offEnd,
                  };
                  const pMid = pt(0.5);
                  const pTo = {
                    x: ex - ux * offEnd,
                    y: ey - uy * offEnd,
                  };
                  const isHorizontal = Math.abs(dx) > Math.abs(dy);
                  const showCenterTag =
                    Boolean(link.label) &&
                    (isHorizontal ? visibleLen >= 150 : visibleLen >= 72);

                  const renderPill = (
                    text: string,
                    x: number,
                    y: number,
                    tone: "if" | "mid"
                  ) => {
                    const width = Math.max(
                      32,
                      Math.round(text.length * 5.4 + 10)
                    );
                    return (
                      <g>
                        <rect
                          x={x - width / 2}
                          y={y - 7}
                          width={width}
                          height="14"
                          rx="3.5"
                          fill={tone === "mid" ? "#09071c" : "#120f30"}
                          stroke={
                            tone === "mid"
                              ? "rgba(56,189,248,0.38)"
                              : "rgba(165,180,252,0.32)"
                          }
                          strokeWidth="0.8"
                        />
                        <text
                          x={x}
                          y={y + 2.3}
                          textAnchor="middle"
                          fill={tone === "mid" ? "#7dd3fc" : "#e2e8f0"}
                          fontSize="7.6"
                          fontWeight={tone === "mid" ? "600" : "700"}
                          fontFamily="var(--font-geist-mono), monospace"
                        >
                          {text}
                        </text>
                      </g>
                    );
                  };

                  return (
                    <g key={`${link.from}-${link.to}`}>
                      <line
                        x1={source.x}
                        y1={source.y}
                        x2={target.x}
                        y2={target.y}
                        stroke="#4b4299"
                        strokeWidth="1.75"
                      />
                      {link.fromIf && visibleLen >= 34
                        ? renderPill(link.fromIf, pFrom.x, pFrom.y, "if")
                        : null}
                      {showCenterTag
                        ? renderPill(link.label, pMid.x, pMid.y, "mid")
                        : null}
                      {link.toIf && visibleLen >= 42
                        ? renderPill(link.toIf, pTo.x, pTo.y, "if")
                        : null}
                    </g>
                  );
                })}

                {/* Clickable PNG-Icon Topology Nodes */}
                {project.nodes.map((node) => {
                  const strokeColor =
                    node.kind === "firewall"
                      ? "#fb7185"
                      : node.kind === "router" ||
                          node.kind === "l3" ||
                          node.kind === "cloud"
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
                          x="-46"
                          y="-26"
                          width="92"
                          height="59"
                          rx="9"
                          fill="rgba(36, 29, 94, 0.35)"
                          stroke={strokeColor}
                          strokeWidth="1.8"
                        />
                      ) : null}

                      <image
                        href={NODE_ICONS[node.kind]}
                        x="-16"
                        y="-24"
                        width="32"
                        height="32"
                      />

                      <rect
                        x="-44"
                        y="10"
                        width="88"
                        height="21"
                        rx="4.5"
                        fill={isNodeSelected ? "#241d5e" : "rgba(15, 12, 41, 0.94)"}
                        stroke={strokeColor}
                        strokeOpacity={isNodeSelected ? "0.95" : "0.5"}
                        strokeWidth={isNodeSelected ? "1.35" : "1"}
                      />
                      <text
                        x="0"
                        y="19.5"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="8.8"
                        fontWeight="700"
                        fontFamily="var(--font-geist-mono), monospace"
                      >
                        {node.label}
                      </text>
                      <text
                        x="0"
                        y="28.5"
                        textAnchor="middle"
                        fill={strokeColor}
                        fontSize="7.2"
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
