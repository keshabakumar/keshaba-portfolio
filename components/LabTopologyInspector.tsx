"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  Info,
  Network,
  Server,
  Terminal,
} from "lucide-react";
import { PROJECTS, type LabNode } from "@/data/portfolio";

type ConsoleTab = "verify" | "config";

interface LabTopologyInspectorProps {
  activeProjectId?: string;
  onSelectProject?: (projectId: string) => void;
}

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

const ROLE_STYLES: Record<
  LabNode["kind"],
  { stroke: string; dot: string; tintBorder: string }
> = {
  firewall: {
    stroke: "#fb7185",
    dot: "bg-[#fb7185]",
    tintBorder: "border-[#fb7185]/35",
  },
  router: {
    stroke: "#38bdf8",
    dot: "bg-[#38bdf8]",
    tintBorder: "border-[#38bdf8]/35",
  },
  l3: {
    stroke: "#38bdf8",
    dot: "bg-[#38bdf8]",
    tintBorder: "border-[#38bdf8]/35",
  },
  cloud: {
    stroke: "#38bdf8",
    dot: "bg-[#38bdf8]",
    tintBorder: "border-[#38bdf8]/35",
  },
  switch: {
    stroke: "#8886ff",
    dot: "bg-[#8886ff]",
    tintBorder: "border-[#8886ff]/35",
  },
  isp: {
    stroke: "#94a3b8",
    dot: "bg-[#94a3b8]",
    tintBorder: "border-[#94a3b8]/35",
  },
  server: {
    stroke: "#facc15",
    dot: "bg-[#facc15]",
    tintBorder: "border-[#facc15]/35",
  },
  host: {
    stroke: "#facc15",
    dot: "bg-[#facc15]",
    tintBorder: "border-[#facc15]/35",
  },
};

function getNodeById(nodes: LabNode[], id: string): LabNode | undefined {
  return nodes.find((node) => node.id === id);
}

function getBoxExitDistance(
  dx: number,
  dy: number,
  goingRightOrDown: boolean
): number {
  const halfW = 44;
  const halfH = goingRightOrDown
    ? dy >= 0
      ? 31
      : 24
    : dy <= 0
      ? 31
      : 24;
  const tx =
    Math.abs(dx) > 1e-3 ? halfW / Math.abs(dx) : Number.POSITIVE_INFINITY;
  const ty =
    Math.abs(dy) > 1e-3 ? halfH / Math.abs(dy) : Number.POSITIVE_INFINITY;
  return Math.min(tx, ty);
}

export function LabTopologyInspector({
  activeProjectId,
  onSelectProject,
}: LabTopologyInspectorProps) {
  const [internalProjectId, setInternalProjectId] = useState(PROJECTS[0].id);
  const [deviceByLab, setDeviceByLab] = useState<Record<string, string>>({});
  const [expandedInAll, setExpandedInAll] = useState<Record<string, boolean>>(
    {}
  );
  const [consoleTab, setConsoleTab] = useState<ConsoleTab>("verify");
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const currentProjectId = activeProjectId ?? internalProjectId;
  const project =
    PROJECTS.find((item) => item.id === currentProjectId) ?? PROJECTS[0];

  const defaultNodeId =
    project.defaultDeviceId ?? project.devices[0]?.nodeId ?? "all";
  const selectedDeviceId = deviceByLab[project.id] ?? defaultNodeId;

  const isAllMode = selectedDeviceId === "all";
  const visibleDevices = isAllMode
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

  function handleSelectProject(nextId: string) {
    setInternalProjectId(nextId);
    onSelectProject?.(nextId);
    setCopied(false);
  }

  function handleSelectDevice(nodeId: string) {
    setDeviceByLab((prev) => ({
      ...prev,
      [project.id]:
        (prev[project.id] ?? defaultNodeId) === nodeId ? "all" : nodeId,
    }));
    if (selectedDeviceId === nodeId) {
      // Entering "All" mode: keep clicked device expanded initially
      setExpandedInAll((prev) => ({
        ...prev,
        [`${project.id}:${nodeId}`]: true,
      }));
    }
    setCopied(false);
  }

  function handleSelectAll() {
    setDeviceByLab((prev) => ({ ...prev, [project.id]: "all" }));
    setExpandedInAll((prev) => ({
      ...prev,
      [`${project.id}:${defaultNodeId}`]: true,
    }));
    setCopied(false);
  }

  function toggleAccordionDevice(nodeId: string) {
    const key = `${project.id}:${nodeId}`;
    setExpandedInAll((prev) => {
      const current = prev[key] ?? nodeId === defaultNodeId;
      return { ...prev, [key]: !current };
    });
  }

  function setAllAccordions(expand: boolean) {
    const updates: Record<string, boolean> = {};
    for (const dev of project.devices) {
      updates[`${project.id}:${dev.nodeId}`] = expand;
    }
    setExpandedInAll((prev) => ({ ...prev, ...updates }));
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
    <div
      id="lab-inspector-root"
      className="scroll-mt-24 min-w-0 max-w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--lab-bg)] text-[var(--lab-text)] shadow-[0_24px_60px_-20px_rgba(7,5,28,0.85)]"
    >
      {/* Top Window Chrome + Horizontal Scrollable Lab Switcher */}
      <div className="flex flex-col gap-3 border-b border-[var(--lab-border)] bg-[var(--lab-surface)] px-3.5 py-3 sm:px-5">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 text-[12px] font-medium text-[var(--lab-muted)]">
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
            {project.featured ? (
              <span className="hidden rounded border border-[var(--accent-gold)]/35 bg-[var(--accent-gold)]/12 px-1.5 py-0.5 text-[10px] font-semibold text-[#fde047] sm:inline">
                Featured
              </span>
            ) : null}
          </div>
          <span className="font-mono text-[11px] text-[var(--lab-muted)]">
            {project.simulationScope}
          </span>
        </div>

        {/* Lab Selector Tabs (horizontal scroll on mobile, wrapped row on larger screens) */}
        <div
          role="tablist"
          aria-label="Select network lab topology"
          className="no-scrollbar flex flex-nowrap gap-1 overflow-x-auto rounded-lg border border-[var(--lab-border)] bg-[var(--lab-bg)] p-1 sm:flex-wrap"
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
                onClick={() => handleSelectProject(item.id)}
                className={`shrink-0 cursor-pointer rounded-md px-2.5 py-1.5 text-center text-[11.5px] font-semibold transition-colors sm:px-3 sm:py-1 sm:text-[12px] ${
                  isSelected
                    ? "bg-[var(--accent-violet)] text-white shadow-[0_2px_10px_rgba(115,100,247,0.45)]"
                    : "text-[var(--lab-muted)] hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {item.shortTitle}
              </button>
            );
          })}
        </div>

        {/* One-line UX helper hint */}
        <p className="flex items-center gap-1.5 text-[11.5px] text-[var(--lab-muted)]">
          <Info
            className="h-3.5 w-3.5 shrink-0 text-[var(--accent-sky)]"
            strokeWidth={1.75}
          />
          <span>
            Select any topology node or device pill and switch between{" "}
            <code className="font-mono text-white">show output</code> and{" "}
            <code className="font-mono text-white">device config</code> to
            inspect verification details.
          </span>
        </p>
      </div>

      {/* Interactive Panel */}
      <div
        id="lab-inspector-panel"
        role="tabpanel"
        aria-labelledby={`lab-tab-${project.id}`}
        className="grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Interactive Topology Schematic + Color-Coded Device Scope Selector */}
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
                aria-label={`Interactive network topology schematic for ${project.title}. Click any device to inspect its verification output and configuration.`}
              >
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

                {/* Topology Links + Endpoint Interface IDs */}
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

                  const isLinkHighlighted =
                    selectedDeviceId === link.from ||
                    selectedDeviceId === link.to;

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
                        stroke={isLinkHighlighted ? "#38bdf8" : "#4b4299"}
                        strokeWidth={isLinkHighlighted ? "2.1" : "1.65"}
                        strokeOpacity={isLinkHighlighted ? "0.9" : "0.85"}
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

                {/* Interactive PNG-Icon Topology Nodes */}
                {project.nodes.map((node) => {
                  const strokeColor = ROLE_STYLES[node.kind].stroke;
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
                      className="group cursor-pointer focus:outline-none"
                    >
                      {/* Hover Halo */}
                      <rect
                        x="-47"
                        y="-27"
                        width="94"
                        height="61"
                        rx="10"
                        fill="rgba(56, 189, 248, 0.08)"
                        stroke={strokeColor}
                        strokeOpacity="0.6"
                        strokeWidth="1.4"
                        className={`transition-opacity duration-150 ${
                          isNodeSelected
                            ? "opacity-100"
                            : "opacity-0 group-hover:opacity-80 group-focus-visible:opacity-90"
                        }`}
                      />

                      {/* Active Outer Halo */}
                      {isNodeSelected ? (
                        <rect
                          x="-49"
                          y="-29"
                          width="98"
                          height="65"
                          rx="11"
                          fill="rgba(36, 29, 94, 0.35)"
                          stroke={strokeColor}
                          strokeWidth="1.8"
                        />
                      ) : null}

                      <g className="transition-transform duration-150 group-hover:-translate-y-0.5">
                        <image
                          href={NODE_ICONS[node.kind]}
                          x="-16"
                          y="-24"
                          width="32"
                          height="32"
                        />
                      </g>

                      <rect
                        x="-44"
                        y="10"
                        width="88"
                        height="21"
                        rx="4.5"
                        fill={
                          isNodeSelected
                            ? "#241d5e"
                            : "rgba(15, 12, 41, 0.94)"
                        }
                        stroke={strokeColor}
                        strokeOpacity={isNodeSelected ? "1" : "0.55"}
                        strokeWidth={isNodeSelected ? "1.45" : "1"}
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

          {/* Color-Coded Device Scope Strip (horizontal scroll on mobile) */}
          <div className="mt-3.5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[var(--lab-muted)]">
              <span className="flex items-center gap-1.5 font-medium">
                <Server
                  className="h-3.5 w-3.5 text-[var(--accent-sky)]"
                  strokeWidth={1.75}
                />
                <span>Device Scope ({project.devices.length} devices)</span>
              </span>
              <span className="hidden items-center gap-2.5 text-[10.5px] sm:inline-flex">
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#fb7185]" /> FW
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" /> Rtr/L3
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8886ff]" /> SW
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#facc15]" /> Host
                </span>
              </span>
            </div>

            <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
              <button
                type="button"
                aria-pressed={isAllMode}
                onClick={handleSelectAll}
                className={`shrink-0 cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                  isAllMode
                    ? "border-[var(--accent-violet)] bg-[var(--accent-violet)] text-white"
                    : "border-[var(--lab-border)] bg-[#141036] text-[var(--lab-muted)] hover:border-[var(--border-strong)] hover:text-white"
                }`}
              >
                All ({project.devices.length})
              </button>

              {project.nodes.map((node) => {
                const isSelected = selectedDeviceId === node.id;
                const role = ROLE_STYLES[node.kind];

                return (
                  <button
                    key={node.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectDevice(node.id)}
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      isSelected
                        ? "border-[var(--accent-sky)] bg-[#1a2952] text-white shadow-[0_0_0_1px_rgba(56,189,248,0.28)]"
                        : `${role.tintBorder} bg-[#141036] text-[var(--lab-muted)] hover:border-[var(--border-strong)] hover:text-white`
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${role.dot}`}
                    />
                    <span>{node.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* CLI Inspector Column */}
        <div className="flex min-w-0 flex-col lg:col-span-6">
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[var(--lab-border)] bg-[var(--lab-surface)] px-3.5 py-2.5 sm:px-5">
            <div className="flex items-center gap-2">
              <Terminal
                className="h-3.5 w-3.5 shrink-0 text-[var(--accent-sky)]"
                strokeWidth={1.75}
              />
              {/* Segmented Pill Switcher */}
              <div
                role="group"
                aria-label="Inspect verification output or device config"
                className="inline-flex rounded-lg border border-[var(--lab-border)] bg-[var(--lab-bg)] p-0.5"
              >
                <button
                  type="button"
                  aria-pressed={consoleTab === "verify"}
                  onClick={() => {
                    setConsoleTab("verify");
                    setCopied(false);
                  }}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-[11.5px] font-semibold transition-colors sm:text-[12px] ${
                    consoleTab === "verify"
                      ? "bg-[var(--accent-violet)] text-white shadow-sm"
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
                      ? "bg-[var(--accent-violet)] text-white shadow-sm"
                      : "text-[var(--lab-muted)] hover:text-white"
                  }`}
                >
                  device config
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isAllMode ? (
                <div className="hidden items-center gap-1 text-[11px] text-[var(--lab-muted)] sm:flex">
                  <button
                    type="button"
                    onClick={() => setAllAccordions(true)}
                    className="cursor-pointer rounded px-1.5 py-0.5 hover:bg-white/[0.06] hover:text-white"
                  >
                    Expand all
                  </button>
                  <span>/</span>
                  <button
                    type="button"
                    onClick={() => setAllAccordions(false)}
                    className="cursor-pointer rounded px-1.5 py-0.5 hover:bg-white/[0.06] hover:text-white"
                  >
                    Collapse
                  </button>
                </div>
              ) : null}

              {/* Visually secondary Copy CTA */}
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--lab-border)] bg-transparent px-2.5 py-1 text-[11px] font-medium text-[var(--lab-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-white"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-emerald-400"
                      strokeWidth={1.75}
                    />
                    <span className="text-emerald-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>{isAllMode ? "Copy All" : "Copy CLI"}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Expected vs. Verified Takeaway Bar */}
          <div className="shrink-0 border-b border-[var(--lab-border)] bg-[#110e2d] px-3.5 py-2.5 sm:px-5">
            <div className="flex items-start gap-2 text-[12px] leading-[1.5] text-[var(--text-secondary)]">
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                strokeWidth={1.85}
              />
              <span>{project.verificationTakeaway}</span>
            </div>
          </div>

          {/* Single-Device View OR Collapsible Accordion for "All" */}
          <div className="relative flex-1 bg-[var(--lab-bg)] lg:min-h-[340px]">
            <div className="lab-terminal-scroll max-h-[420px] min-w-0 divide-y divide-[var(--lab-border)] overflow-y-auto lg:absolute lg:inset-0 lg:max-h-none">
            {activeDevices.map((device) => {
              const snippet =
                consoleTab === "verify" ? device.showOutput : device.iosConfig;
              const accordionKey = `${project.id}:${device.nodeId}`;
              const isExpanded =
                !isAllMode ||
                (expandedInAll[accordionKey] ??
                  device.nodeId === defaultNodeId);

              return (
                <div key={device.nodeId} className="min-w-0">
                  {isAllMode ? (
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleAccordionDevice(device.nodeId)}
                      className="flex w-full cursor-pointer items-center justify-between gap-2 border-b border-[var(--lab-border)]/70 bg-[#120f30] px-3.5 py-2.5 text-left transition-colors hover:bg-[#191540] sm:px-5"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <ChevronDown
                          className={`h-3.5 w-3.5 shrink-0 text-[var(--lab-muted)] transition-transform duration-150 ${
                            isExpanded ? "rotate-0" : "-rotate-90"
                          }`}
                          strokeWidth={1.8}
                        />
                        <span className="font-mono text-[11.5px] font-semibold text-[var(--accent-gold)]">
                          {device.name}
                        </span>
                        <span className="truncate text-[11px] text-[var(--lab-muted)]">
                          &bull; {device.role}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-[var(--accent-sky)]">
                        {device.address}
                      </span>
                    </button>
                  ) : (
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
                  )}

                  {isExpanded ? (
                    <pre className="lab-terminal-scroll tabular-nums min-w-0 overflow-x-auto p-3.5 font-mono text-[11px] leading-[1.6] text-[#e6e4ff] sm:px-5 sm:py-3.5 sm:text-[12px] sm:leading-[1.65]">
                      <code>{snippet}</code>
                    </pre>
                  ) : null}
                </div>
              );
            })}
            </div>
          </div>
          <span className="sr-only" aria-live="polite">
            {copied ? "CLI snippet copied to clipboard" : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
