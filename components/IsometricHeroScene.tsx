import Link from "next/link";

export function IsometricHeroScene() {
  return (
    <div
      className="relative mx-auto w-full max-w-[460px] sm:max-w-[520px] lg:max-w-none select-none"
      aria-label="Isometric illustration of enterprise network topology, Cisco IOS modules, and security controls"
    >
      {/* Ambient glow behind the isometric stack */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle_at_54%_50%,rgba(56,189,248,0.22),rgba(115,100,247,0.18)_45%,transparent_72%)] blur-2xl"
      />

      <svg
        viewBox="12 46 534 422"
        className="relative z-10 h-auto w-full drop-shadow-[0_28px_48px_rgba(6,4,24,0.62)]"
        role="img"
        aria-label="Isometric network engineering dashboard graphic"
      >
        <defs>
          {/* Sphere radial shading */}
          <radialGradient id="iso-sphere" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#7b83a6" />
          </radialGradient>

          <radialGradient id="iso-cloud-blur" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(226, 232, 240, 0.55)" />
            <stop offset="100%" stopColor="rgba(226, 232, 240, 0)" />
          </radialGradient>

          {/* Panel gradients */}
          <linearGradient id="iso-back-glass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6344d4" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#2b1e70" stopOpacity="0.14" />
          </linearGradient>

          <linearGradient id="iso-board-white" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e8eefc" />
          </linearGradient>

          <linearGradient id="iso-sidebar-violet" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7b5cff" />
            <stop offset="100%" stopColor="#5835e5" />
          </linearGradient>

          <linearGradient id="iso-blue-card" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#26a9ff" />
            <stop offset="100%" stopColor="#0979e6" />
          </linearGradient>

          <linearGradient id="iso-coral-card" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff5383" />
            <stop offset="100%" stopColor="#e11d58" />
          </linearGradient>

          <linearGradient id="iso-gold-pill" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffd338" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>

          <linearGradient id="iso-wire-border" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.42)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0.45)" />
          </linearGradient>

          <filter id="iso-soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#090624" floodOpacity="0.4" />
          </filter>

          <filter id="iso-card-shadow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="-6" dy="12" stdDeviation="10" floodColor="#100b38" floodOpacity="0.45" />
          </filter>
        </defs>

        {/* Soft ambient clouds behind lower right */}
        <circle cx="482" cy="368" r="46" fill="url(#iso-cloud-blur)" />
        <circle cx="448" cy="382" r="32" fill="url(#iso-cloud-blur)" />

        {/* Backmost wireframe glass plane */}
        <g transform="matrix(0.88, 0.44, 0, 1, 152, 68)">
          <rect
            x="0"
            y="0"
            width="308"
            height="214"
            rx="22"
            fill="url(#iso-back-glass)"
            stroke="url(#iso-wire-border)"
            strokeWidth="1.2"
          />
        </g>

        {/* Mid translucent glass plane */}
        <g transform="matrix(0.88, 0.44, 0, 1, 128, 92)">
          <rect
            x="0"
            y="0"
            width="308"
            height="214"
            rx="22"
            fill="rgba(255, 255, 255, 0.08)"
            stroke="rgba(255, 255, 255, 0.28)"
            strokeWidth="1"
          />
        </g>

        {/* Main White Isometric Dashboard Board */}
        <g
          transform="matrix(0.88, 0.44, 0, 1, 108, 108)"
          filter="url(#iso-soft-shadow)"
        >
          {/* Board edge depth */}
          <rect
            x="4"
            y="3"
            width="304"
            height="210"
            rx="20"
            fill="#cbd5e1"
          />
          <rect
            x="0"
            y="0"
            width="304"
            height="210"
            rx="20"
            fill="url(#iso-board-white)"
          />

          {/* Central Azure Network Topology Tile */}
          <rect
            x="92"
            y="42"
            width="136"
            height="92"
            rx="14"
            fill="url(#iso-blue-card)"
          />
          {/* Isometric Cube / Router Core inside Azure Tile */}
          <g transform="translate(128, 66)">
            <polygon points="18,0 36,9 18,18 0,9" fill="#fde047" />
            <polygon points="0,9 18,18 18,38 0,29" fill="#f59e0b" />
            <polygon points="18,18 36,9 36,29 18,38" fill="#fbbf24" />
            <circle cx="38" cy="34" r="6.5" fill="#f43f75" />
          </g>
          {/* Mini schematic box inside Azure Tile */}
          <rect
            x="182"
            y="58"
            width="34"
            height="26"
            rx="5"
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="1.6"
          />
          <polyline
            points="186,78 195,68 202,74 208,65 213,78"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="193" cy="64" r="2.2" fill="#ffffff" />

          {/* Status strip below Azure Tile */}
          <rect x="116" y="146" width="108" height="22" rx="8" fill="#e2e8f0" opacity="0.65" />
          <circle cx="132" cy="157" r="4" fill="#f43f75" />
          <rect x="144" y="154" width="38" height="5" rx="2.5" fill="#94a3b8" />
          <rect x="188" y="154" width="24" height="5" rx="2.5" fill="#38bdf8" />

          {/* Right Vertical Blue Action Rail */}
          <rect
            x="244"
            y="24"
            width="50"
            height="174"
            rx="14"
            fill="url(#iso-blue-card)"
          />
          {/* Hamburger dots */}
          <rect x="262" y="34" width="14" height="2.2" rx="1" fill="#ffffff" />
          <rect x="262" y="39" width="14" height="2.2" rx="1" fill="#ffffff" />
          <rect x="262" y="44" width="14" height="2.2" rx="1" fill="#ffffff" />

          {/* Gold pill inside right rail */}
          <rect
            x="253"
            y="58"
            width="32"
            height="120"
            rx="16"
            fill="url(#iso-gold-pill)"
          />
          {/* Three crisp circular white icon badges inside Gold pill */}
          <circle cx="269" cy="79" r="10.5" fill="#ffffff" />
          <polygon points="266,74 274,79 266,84" fill="#f59e0b" />

          <circle cx="269" cy="116" r="10.5" fill="#ffffff" />
          <rect x="263" y="111" width="12" height="10" rx="2.5" fill="none" stroke="#f59e0b" strokeWidth="1.8" />
          <circle cx="269" cy="116" r="2.5" fill="#f59e0b" />

          <circle cx="269" cy="153" r="10.5" fill="#ffffff" />
          <path d="M264 150 L271 150 L271 156 L264 156 Z M271 153 L275 150 L275 156 Z" fill="#f59e0b" />
        </g>

        {/* Top-Left Floating Search / CLI Prompt Pill */}
        <g
          transform="matrix(0.88, 0.44, 0, 1, 74, 86)"
          filter="url(#iso-card-shadow)"
        >
          <rect x="0" y="0" width="138" height="32" rx="11" fill="#ffffff" />
          <text
            x="16"
            y="20"
            fill="#475569"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-open-sans), sans-serif"
          >
            show ip ospf
          </text>
          <circle cx="117" cy="15" r="5.5" fill="none" stroke="#2563eb" strokeWidth="2" />
          <line x1="121" y1="19" x2="126" y2="24" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Top-Right Floating Progress + Cloud Uplink Bar */}
        <g
          transform="matrix(0.88, 0.44, 0, 1, 250, 114)"
          filter="url(#iso-card-shadow)"
        >
          <rect x="0" y="0" width="166" height="34" rx="12" fill="#ffffff" />
          {/* Progress track */}
          <rect x="14" y="12" width="104" height="10" rx="5" fill="#e2e8f0" />
          <rect x="14" y="12" width="66" height="10" rx="5" fill="url(#iso-blue-card)" />
          <line x1="34" y1="12" x2="29" y2="22" stroke="#ffffff" strokeWidth="2" opacity="0.55" />
          <line x1="52" y1="12" x2="47" y2="22" stroke="#ffffff" strokeWidth="2" opacity="0.55" />
          <line x1="70" y1="12" x2="65" y2="22" stroke="#ffffff" strokeWidth="2" opacity="0.55" />
          {/* Coral Cloud / Uplink Badge */}
          <rect x="128" y="6" width="26" height="22" rx="8" fill="url(#iso-coral-card)" />
          <path
            d="M136 20 C134 20 133 18.5 134 17 C134.5 15 136.5 14 138.5 14.5 C139.5 13 142 13 143 14.8 C145 15 146 16.5 145.5 18.2 C145.2 19.3 144.2 20 143 20 Z"
            fill="#ffffff"
          />
        </g>

        {/* Foreground Left Floating Violet Sidebar Card */}
        <g
          transform="matrix(0.88, 0.44, 0, 1, 90, 146)"
          filter="url(#iso-card-shadow)"
        >
          <rect
            x="3"
            y="2"
            width="116"
            height="172"
            rx="16"
            fill="#4328b8"
          />
          <rect
            x="0"
            y="0"
            width="116"
            height="172"
            rx="16"
            fill="url(#iso-sidebar-violet)"
          />

          {/* Item 1: Gold Active Pill */}
          <rect x="12" y="18" width="92" height="24" rx="12" fill="url(#iso-gold-pill)" />
          <circle cx="24" cy="30" r="6" fill="rgba(255,255,255,0.28)" />
          <path d="M21 30 L24 27 L27 30 L27 33 L21 33 Z" fill="#ffffff" />
          <text
            x="36"
            y="33.5"
            fill="#ffffff"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-open-sans), sans-serif"
          >
            VLANs + FGT
          </text>

          {/* Item 2: White Pill */}
          <rect x="12" y="54" width="92" height="24" rx="12" fill="#ffffff" />
          <circle cx="24" cy="66" r="6" fill="#e0e7ff" />
          <circle cx="24" cy="66" r="2.4" fill="#6366f1" />
          <text
            x="36"
            y="69.5"
            fill="#334155"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-open-sans), sans-serif"
          >
            OSPF / EIGRP
          </text>

          {/* Item 3: White Pill */}
          <rect x="12" y="90" width="92" height="24" rx="12" fill="#ffffff" />
          <circle cx="24" cy="102" r="6" fill="#e0e7ff" />
          <rect x="21.5" y="99.5" width="5" height="5" rx="1.5" fill="#6366f1" />
          <text
            x="36"
            y="105.5"
            fill="#334155"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-open-sans), sans-serif"
          >
            HSRP / LACP
          </text>

          {/* Bottom Sky-Blue Pill CTA */}
          <Link href="#labs">
            <rect x="12" y="130" width="92" height="26" rx="13" fill="url(#iso-blue-card)" />
            <text
              x="58"
              y="146.5"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="var(--font-montserrat), sans-serif"
            >
              Inspect Labs
            </text>
          </Link>
        </g>

        {/* Bottom-Center Floating Azure Gear/Config Tile */}
        <g
          transform="matrix(0.88, 0.44, 0, 1, 218, 286)"
          filter="url(#iso-card-shadow)"
        >
          <rect x="0" y="0" width="54" height="54" rx="14" fill="url(#iso-blue-card)" />
          <g transform="translate(27, 27)">
            <circle cx="0" cy="0" r="11" fill="none" stroke="#ffffff" strokeWidth="4.2" strokeDasharray="5 3.6" />
            <circle cx="0" cy="0" r="6.5" fill="#ffffff" />
            <circle cx="0" cy="0" r="3.2" fill="#0979e6" />
          </g>
        </g>

        {/* Foreground Bottom-Right Coral Security / ACL Card */}
        <g
          transform="matrix(0.88, 0.44, 0, 1, 294, 308)"
          filter="url(#iso-card-shadow)"
        >
          <rect x="3" y="2" width="124" height="72" rx="15" fill="#be123c" />
          <rect x="0" y="0" width="124" height="72" rx="15" fill="url(#iso-coral-card)" />
          <rect x="16" y="16" width="52" height="6" rx="3" fill="#ffffff" />
          <rect x="16" y="28" width="82" height="4.5" rx="2.25" fill="rgba(255,255,255,0.65)" />
          <rect x="74" y="48" width="34" height="12" rx="6" fill="url(#iso-gold-pill)" />
        </g>

        {/* Floating Matte 3D Pearl Spheres (matching template composition) */}
        <g className="animate-iso-float">
          <circle cx="424" cy="112" r="28" fill="url(#iso-sphere)" />
          <circle cx="464" cy="134" r="19" fill="url(#iso-sphere)" />
          <circle cx="502" cy="118" r="5.5" fill="url(#iso-sphere)" />
        </g>

        <g className="animate-iso-float-delayed">
          <circle cx="62" cy="310" r="21" fill="url(#iso-sphere)" />
          <circle cx="88" cy="336" r="12" fill="url(#iso-sphere)" />
          <circle cx="33" cy="322" r="6" fill="url(#iso-sphere)" />
        </g>
      </svg>
    </div>
  );
}
