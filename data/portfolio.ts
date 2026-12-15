export interface CertificationTrack {
  id: string;
  title: string;
  scope: string;
  status: "Trained" | "Pursuing";
}

export interface LabNode {
  id: string;
  label: string;
  role: string;
  subnet: string;
  x: number;
  y: number;
  kind: "router" | "switch" | "host";
}

export interface LabLink {
  from: string;
  to: string;
  label: string;
}

export interface NetworkProject {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  stack: string;
  summary: string;
  highlights: string[];
  protocols: string[];
  nodes: LabNode[];
  links: LabLink[];
  iosConfig: string;
  showOutput: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: "Keshaba Kumar Maharana",
  shortName: "Keshaba Maharana",
  headline: "Enterprise Routing, Switching & Network Infrastructure",
  roleBadge: "2026 B.Tech ECE Graduate • Open to Entry-Level Network Roles",
  summary:
    "Focused on building reliable, segmented, and redundant enterprise networks. Trained in CCNA (200-301) and CCNP Enterprise Routing & Switching with hands-on internship diagnostics at Ollasoftware and multi-protocol Cisco IOS lab deployments.",
  location: "Berhampur, Odisha, India (Open to Relocation)",
  phone: "+91-8144451626",
  email: "keshabakumarmaharana@gmail.com",
  linkedin: "https://www.linkedin.com/in/keshaba-kumar-maharana",
  resumePath: "/Keshaba_Kumar_Maharana_Resume.pdf",
};

export const CERTIFICATIONS: CertificationTrack[] = [
  {
    id: "ccna",
    title: "CCNA (200-301)",
    scope: "Network Fundamentals, Switching, IP Routing & Core Security",
    status: "Trained",
  },
  {
    id: "ccnp",
    title: "CCNP (R&S & Advanced Routing)",
    scope: "Multi-Area OSPF, EIGRP, BGP Basics, HSRP, VRRP & Path Control",
    status: "Trained",
  },
  {
    id: "sec-sdwan",
    title: "Firewalls, SD-WAN & Network Automation",
    scope: "Next-Gen Firewall Policies, Overlay Fabrics & Python / REST Workflows",
    status: "Pursuing",
  },
];

export const INTERNSHIP = {
  role: "Network Security Engineer Intern",
  company: "Ollasoftware (Victor Chasex Pvt. Ltd.)",
  duration: "June 2026 – Sept 2026 (3 Months)",
  location: "Bengaluru, India",
  internId: "VC/OL/015",
  responsibilities: [
    {
      title: "Network Monitoring & Support",
      detail:
        "Monitored active network devices, verified link availability, and supported routine maintenance and Layer 1–3 troubleshooting across engineering testbeds.",
    },
    {
      title: "Security & Traffic Controls",
      detail:
        "Assisted in configuring and validating Standard and Extended ACLs, Switch Port Security policies, and NAT/PAT translations for controlled access.",
    },
    {
      title: "Connectivity Diagnostics",
      detail:
        "Diagnosed packet loss, latency spikes, and routing reachability issues using Ping, Traceroute, and SNMP logs under senior engineer guidance.",
    },
    {
      title: "Technical Documentation",
      detail:
        "Maintained structured diagnostic reports, device configuration baselines, and protocol verification notes for operational handoffs.",
    },
  ],
};

export const EDUCATION = {
  degree: "B.Tech in Electronics & Communication Engineering",
  institution: "Gandhi Academy of Technology and Engineering (GATE), Berhampur",
  affiliation: "Affiliated to BPUT, Odisha",
  period: "2022 – 2026",
  cgpa: "7.8 / 10",
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Networking Fundamentals",
    items: [
      "OSI Model",
      "TCP/IP",
      "IPv4 & IPv6 Addressing",
      "Subnetting (VLSM / CIDR)",
      "TCP / UDP / ICMP / ARP",
      "SSH & Telnet",
    ],
  },
  {
    category: "Switching & Redundancy",
    items: [
      "VLANs",
      "Inter-VLAN Routing (802.1Q / ROAS / SVI)",
      "STP / RSTP",
      "DTP & VTP",
      "Port Security",
      "EtherChannel (LACP / PAgP)",
      "HSRP / VRRP / GLBP",
    ],
  },
  {
    category: "Routing Protocols & Services",
    items: [
      "Static & Default Routing",
      "RIP",
      "OSPF (Multi-Area)",
      "EIGRP",
      "BGP (Basics)",
      "DNS & DHCP",
      "NAT & PAT",
    ],
  },
  {
    category: "Network Security",
    items: [
      "Standard ACLs",
      "Extended ACLs",
      "Switch Port Security",
      "Basic Firewall Concepts",
      "VPN Fundamentals",
      "Traffic Filtering",
    ],
  },
  {
    category: "Tools & Diagnostics",
    items: [
      "Cisco Packet Tracer",
      "GNS3",
      "Wireshark",
      "SolarWinds",
      "Ping & Traceroute",
      "SNMP & Syslog",
      "PuTTY & Tera Term",
    ],
  },
  {
    category: "Core Strengths & Languages",
    items: [
      "Analytical Problem-Solving",
      "Systematic Fault Isolation",
      "Technical Documentation",
      "English (Fluent)",
      "Hindi (Fluent)",
      "Odia (Native)",
    ],
  },
];

export const PROJECTS: NetworkProject[] = [
  {
    id: "campus-vlan",
    code: "LAB-01",
    title: "Campus LAN Segmentation & Inter-VLAN Routing",
    shortTitle: "Campus VLANs",
    stack: "Cisco Packet Tracer • Cisco IOS",
    summary:
      "Designed a segmented multi-department enterprise LAN separating Admin, Staff, and Operations subnets using IEEE 802.1Q trunking, Router-on-a-Stick routing, and port-level MAC security.",
    highlights: [
      "Separated broadcast domains into VLAN 10 (Admin), VLAN 20 (Staff), and VLAN 30 (Operations).",
      "Configured 802.1Q trunk links with explicit allowed-VLAN filtering to minimize unnecessary broadcast propagation.",
      "Implemented Router-on-a-Stick sub-interfaces with dot1Q encapsulation and verified cross-VLAN reachability.",
      "Applied Switch Port Security using sticky MAC learning and restrict violation policies on edge access ports.",
    ],
    protocols: ["IEEE 802.1Q", "Router-on-a-Stick", "Port Security", "VLSM"],
    nodes: [
      { id: "r1", label: "R1-GW", role: "ROAS Gateway", subnet: "10.10.0.1", x: 210, y: 42, kind: "router" },
      { id: "sw1", label: "SW-CORE", role: "802.1Q Trunk", subnet: "V10/20/30", x: 210, y: 124, kind: "switch" },
      { id: "pc1", label: "Admin", role: "VLAN 10", subnet: "10.10.10.0/24", x: 75, y: 208, kind: "host" },
      { id: "pc2", label: "Staff", role: "VLAN 20", subnet: "10.10.20.0/24", x: 210, y: 208, kind: "host" },
      { id: "pc3", label: "Ops", role: "VLAN 30", subnet: "10.10.30.0/24", x: 345, y: 208, kind: "host" },
    ],
    links: [
      { from: "r1", to: "sw1", label: "Gi0/0.10-30" },
      { from: "sw1", to: "pc1", label: "Fa0/1" },
      { from: "sw1", to: "pc2", label: "Fa0/5" },
      { from: "sw1", to: "pc3", label: "Fa0/9" },
    ],
    iosConfig: `interface GigabitEthernet0/0.10
 description Admin_VLAN_Gateway
 encapsulation dot1Q 10
 ip address 10.10.10.1 255.255.255.0
!
interface FastEthernet0/1
 switchport mode access
 switchport access vlan 10
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
 switchport port-security violation restrict`,
    showOutput: `SW-CORE# show interfaces trunk
Port        Mode         Encapsulation  Status        Native vlan
Gi0/1       on           802.1q         trunking      99

Port        Vlans allowed on trunk
Gi0/1       10,20,30

SW-CORE# show port-security interface Fa0/1
Port Security              : Enabled
Port Status                : Secure-up
Violation Mode             : Restrict
Maximum MAC Addresses      : 2
Sticky MAC Addresses       : 1`,
  },
  {
    id: "dynamic-routing",
    code: "LAB-02",
    title: "Multi-Area Dynamic Routing Deployment (OSPF & EIGRP)",
    shortTitle: "OSPF & EIGRP",
    stack: "Cisco IOS • GNS3 / Packet Tracer",
    summary:
      "Configured and verified multi-area OSPF (Area 0 backbone and Area 10 stub branch) alongside EIGRP topologies to establish loop-free dynamic path calculation and predictable failover.",
    highlights: [
      "Engineered OSPF backbone Area 0 and branch Area 10 with explicit router-id assignment and passive access interfaces.",
      "Verified neighbor adjacency formation (FULL state), LSDB synchronization, and ABR inter-area route propagation.",
      "Built parallel EIGRP autonomous system lab testing feasible successor failover and metric calculation.",
      "Validated convergence and path determinism via Ping, Traceroute, and IOS neighbor/route inspection commands.",
    ],
    protocols: ["Multi-Area OSPF", "EIGRP", "DR/BDR", "SPF Convergence"],
    nodes: [
      { id: "r0", label: "R1-CORE", role: "Area 0 DR", subnet: "1.1.1.1/32", x: 110, y: 55, kind: "router" },
      { id: "r1", label: "R2-ABR", role: "Area 0 / 10", subnet: "2.2.2.2/32", x: 310, y: 55, kind: "router" },
      { id: "r2", label: "R3-EDGE", role: "Area 10", subnet: "3.3.3.3/32", x: 310, y: 185, kind: "router" },
      { id: "r3", label: "R4-EIGRP", role: "AS 100", subnet: "4.4.4.4/32", x: 110, y: 185, kind: "router" },
    ],
    links: [
      { from: "r0", to: "r1", label: "Area 0" },
      { from: "r1", to: "r2", label: "Area 10" },
      { from: "r0", to: "r3", label: "EIGRP 100" },
      { from: "r3", to: "r2", label: "Backup" },
    ],
    iosConfig: `router ospf 1
 router-id 2.2.2.2
 passive-interface GigabitEthernet0/2
 network 10.0.12.0 0.0.0.3 area 0
 network 10.0.23.0 0.0.0.3 area 10
!
router eigrp 100
 network 172.16.10.0 0.0.0.255
 no auto-summary`,
    showOutput: `R2-ABR# show ip ospf neighbor
Neighbor ID   Pri   State           Dead Time   Address      Interface
1.1.1.1         1   FULL/DR         00:00:34    10.0.12.1    Gi0/0
3.3.3.3         1   FULL/BDR        00:00:36    10.0.23.2    Gi0/1

R2-ABR# show ip route ospf
O     10.10.1.0/24 [110/2] via 10.0.12.1, 00:14:21, GigabitEthernet0/0
O IA  10.20.1.0/24 [110/2] via 10.0.23.2, 00:12:08, GigabitEthernet0/1`,
  },
  {
    id: "redundancy-hsrp",
    code: "LAB-03",
    title: "Network Redundancy & Link Aggregation (HSRP & EtherChannel)",
    shortTitle: "HSRP & LACP",
    stack: "Cisco IOS • GNS3 / Packet Tracer",
    summary:
      "Built high-availability campus core uplinks combining LACP EtherChannel bundling with HSRP first-hop gateway redundancy to maintain sub-second uplink tolerance and deterministic active gateway selection.",
    highlights: [
      "Configured HSRP Group 10 with priority tuning (120 vs 100) and preempt enabled for predictable active gateway recovery.",
      "Bundled redundant physical switch uplinks into Port-Channel 1 using IEEE 802.3ad LACP active negotiation.",
      "Eliminated single points of failure across distribution-to-access links without STP blocking available bandwidth.",
      "Tested simulated link and primary-router failure to validate standby takeover and continuous ICMP reachability.",
    ],
    protocols: ["HSRP", "LACP (802.3ad)", "Preemption", "High Availability"],
    nodes: [
      { id: "d1", label: "DIST-1", role: "HSRP Active", subnet: "Pri 120", x: 110, y: 55, kind: "router" },
      { id: "d2", label: "DIST-2", role: "HSRP Standby", subnet: "Pri 100", x: 310, y: 55, kind: "router" },
      { id: "vip", label: "VIP Gateway", role: "192.168.10.1", subnet: "HSRP Grp 10", x: 210, y: 122, kind: "switch" },
      { id: "acc", label: "ACC-SW1", role: "Port-Ch 1", subnet: "LACP Active", x: 210, y: 206, kind: "switch" },
    ],
    links: [
      { from: "d1", to: "d2", label: "Po1 (LACP)" },
      { from: "d1", to: "vip", label: "Active" },
      { from: "d2", to: "vip", label: "Standby" },
      { from: "vip", to: "acc", label: "2x1G Trunk" },
    ],
    iosConfig: `interface Vlan10
 ip address 192.168.10.2 255.255.255.0
 standby version 2
 standby 10 ip 192.168.10.1
 standby 10 priority 120
 standby 10 preempt
!
interface range GigabitEthernet0/1 - 2
 channel-group 1 mode active
 switchport mode trunk`,
    showOutput: `DIST-1# show standby brief
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Vl10        10   120 P Active  local           192.168.10.3    192.168.10.1

DIST-1# show etherchannel summary
Group  Port-channel  Protocol    Ports
------+-------------+-----------+---------------------------------------
1      Po1(SU)         LACP      Gi0/1(P)    Gi0/2(P)`,
  },
];
