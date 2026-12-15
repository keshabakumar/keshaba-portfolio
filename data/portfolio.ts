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

export interface LabDeviceConfig {
  nodeId: string;
  name: string;
  role: string;
  address: string;
  iosConfig: string;
  showOutput: string;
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
  devices: LabDeviceConfig[];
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
    devices: [
      {
        nodeId: "r1",
        name: "R1-GW",
        role: "ROAS Gateway",
        address: "10.10.10.1 / 20.1 / 30.1",
        iosConfig: `hostname R1-GW
!
interface GigabitEthernet0/0
 description Trunk_to_SW-CORE_Gi0/1
 no ip address
 no shutdown
!
interface GigabitEthernet0/0.10
 description Admin_VLAN_Gateway
 encapsulation dot1Q 10
 ip address 10.10.10.1 255.255.255.0
!
interface GigabitEthernet0/0.20
 description Staff_VLAN_Gateway
 encapsulation dot1Q 20
 ip address 10.10.20.1 255.255.255.0
!
interface GigabitEthernet0/0.30
 description Ops_VLAN_Gateway
 encapsulation dot1Q 30
 ip address 10.10.30.1 255.255.255.0`,
        showOutput: `R1-GW# show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     unassigned      YES unset  up                    up
GigabitEthernet0/0.10  10.10.10.1      YES manual up                    up
GigabitEthernet0/0.20  10.10.20.1      YES manual up                    up
GigabitEthernet0/0.30  10.10.30.1      YES manual up                    up

R1-GW# show ip route connected
C    10.10.10.0/24 is directly connected, GigabitEthernet0/0.10
C    10.10.20.0/24 is directly connected, GigabitEthernet0/0.20
C    10.10.30.0/24 is directly connected, GigabitEthernet0/0.30`,
      },
      {
        nodeId: "sw1",
        name: "SW-CORE",
        role: "802.1Q Core Switch",
        address: "VLANs 10, 20, 30",
        iosConfig: `hostname SW-CORE
!
vlan 10
 name ADMIN
vlan 20
 name STAFF
vlan 30
 name OPS
vlan 99
 name NATIVE_UNUSED
!
interface GigabitEthernet0/1
 description Uplink_to_R1-GW_Gi0/0
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,20,30
!
interface FastEthernet0/1
 description Admin_Host_Access
 switchport mode access
 switchport access vlan 10
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
 switchport port-security violation restrict
!
interface FastEthernet0/5
 description Staff_Host_Access
 switchport mode access
 switchport access vlan 20
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
 switchport port-security violation restrict
!
interface FastEthernet0/9
 description Ops_Host_Access
 switchport mode access
 switchport access vlan 30
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
 switchport port-security violation restrict`,
        showOutput: `SW-CORE# show interfaces trunk
Port        Mode         Encapsulation  Status        Native vlan
Gi0/1       on           802.1q         trunking      99

Port        Vlans allowed on trunk
Gi0/1       10,20,30

SW-CORE# show vlan brief
VLAN Name                             Status    Ports
---- -------------------------------- --------- -------------------------------
10   ADMIN                            active    Fa0/1
20   STAFF                            active    Fa0/5
30   OPS                              active    Fa0/9
99   NATIVE_UNUSED                    active

SW-CORE# show port-security
Secure Port  MaxSecureAddr  CurrentAddr  SecurityViolation  Security Action
Fa0/1                    2            1                  0         Restrict
Fa0/5                    2            1                  0         Restrict
Fa0/9                    2            1                  0         Restrict`,
      },
      {
        nodeId: "pc1",
        name: "Admin (PC1)",
        role: "VLAN 10 Endpoint",
        address: "10.10.10.10/24",
        iosConfig: `Host: PC1-ADMIN (Connected to SW-CORE Fa0/1)
VLAN Assignment : VLAN 10 (ADMIN)
IPv4 Address    : 10.10.10.10
Subnet Mask     : 255.255.255.0
Default Gateway : 10.10.10.1 (R1-GW Gi0/0.10)
MAC Binding     : Sticky learned on Fa0/1`,
        showOutput: `PC1-ADMIN> ipconfig
IPv4 Address................: 10.10.10.10
Subnet Mask.................: 255.255.255.0
Default Gateway.............: 10.10.10.1

PC1-ADMIN> ping 10.10.20.10 -n 2
Reply from 10.10.20.10: bytes=32 time<1ms TTL=127
Reply from 10.10.20.10: bytes=32 time<1ms TTL=127
Packets: Sent = 2, Received = 2, Lost = 0 (0% loss)`,
      },
      {
        nodeId: "pc2",
        name: "Staff (PC2)",
        role: "VLAN 20 Endpoint",
        address: "10.10.20.10/24",
        iosConfig: `Host: PC2-STAFF (Connected to SW-CORE Fa0/5)
VLAN Assignment : VLAN 20 (STAFF)
IPv4 Address    : 10.10.20.10
Subnet Mask     : 255.255.255.0
Default Gateway : 10.10.20.1 (R1-GW Gi0/0.20)
MAC Binding     : Sticky learned on Fa0/5`,
        showOutput: `PC2-STAFF> ipconfig
IPv4 Address................: 10.10.20.10
Subnet Mask.................: 255.255.255.0
Default Gateway.............: 10.10.20.1

PC2-STAFF> tracert 10.10.30.10
  1    <1 ms    <1 ms    10.10.20.1
  2     1 ms     1 ms    10.10.30.10
Trace complete.`,
      },
      {
        nodeId: "pc3",
        name: "Ops (PC3)",
        role: "VLAN 30 Endpoint",
        address: "10.10.30.10/24",
        iosConfig: `Host: PC3-OPS (Connected to SW-CORE Fa0/9)
VLAN Assignment : VLAN 30 (OPS)
IPv4 Address    : 10.10.30.10
Subnet Mask     : 255.255.255.0
Default Gateway : 10.10.30.1 (R1-GW Gi0/0.30)
MAC Binding     : Sticky learned on Fa0/9`,
        showOutput: `PC3-OPS> ipconfig
IPv4 Address................: 10.10.30.10
Subnet Mask.................: 255.255.255.0
Default Gateway.............: 10.10.30.1

PC3-OPS> ping 10.10.10.10 -n 2
Reply from 10.10.10.10: bytes=32 time<1ms TTL=127
Reply from 10.10.10.10: bytes=32 time<1ms TTL=127
Packets: Sent = 2, Received = 2, Lost = 0 (0% loss)`,
      },
    ],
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
    devices: [
      {
        nodeId: "r0",
        name: "R1-CORE",
        role: "OSPF Area 0 DR / EIGRP Core",
        address: "1.1.1.1/32",
        iosConfig: `hostname R1-CORE
!
interface Loopback0
 ip address 1.1.1.1 255.255.255.255
!
interface GigabitEthernet0/0
 description Link_to_R2-ABR_Area0
 ip address 10.0.12.1 255.255.255.252
 ip ospf priority 100
 no shutdown
!
interface GigabitEthernet0/1
 description Link_to_R4-EIGRP_AS100
 ip address 172.16.10.1 255.255.255.252
 no shutdown
!
interface GigabitEthernet0/2
 description Core_LAN_10.10.1.0/24
 ip address 10.10.1.1 255.255.255.0
 no shutdown
!
router ospf 1
 router-id 1.1.1.1
 passive-interface GigabitEthernet0/2
 network 1.1.1.1 0.0.0.0 area 0
 network 10.0.12.0 0.0.0.3 area 0
 network 10.10.1.0 0.0.0.255 area 0
!
router eigrp 100
 eigrp router-id 1.1.1.1
 passive-interface GigabitEthernet0/2
 network 172.16.10.0 0.0.0.3
 network 10.10.1.0 0.0.0.255
 no auto-summary`,
        showOutput: `R1-CORE# show ip ospf neighbor
Neighbor ID   Pri   State           Dead Time   Address      Interface
2.2.2.2         1   FULL/BDR        00:00:33    10.0.12.2    GigabitEthernet0/0

R1-CORE# show ip eigrp neighbors
EIGRP-IPv4 Neighbors for AS(100)
H   Address                 Interface       Hold Uptime   SRTT   RTO  Q  Seq
0   172.16.10.2             Gi0/1             12 00:18:40   14   100  0   18

R1-CORE# show ip route ospf
O IA  10.20.1.0/24 [110/3] via 10.0.12.2, 00:14:19, GigabitEthernet0/0`,
      },
      {
        nodeId: "r1",
        name: "R2-ABR",
        role: "Area 0 / Area 10 ABR",
        address: "2.2.2.2/32",
        iosConfig: `hostname R2-ABR
!
interface Loopback0
 ip address 2.2.2.2 255.255.255.255
!
interface GigabitEthernet0/0
 description Link_to_R1-CORE_Area0
 ip address 10.0.12.2 255.255.255.252
 no shutdown
!
interface GigabitEthernet0/1
 description Link_to_R3-EDGE_Area10
 ip address 10.0.23.1 255.255.255.252
 no shutdown
!
interface GigabitEthernet0/2
 description ABR_Management_LAN
 ip address 10.0.2.1 255.255.255.0
 no shutdown
!
router ospf 1
 router-id 2.2.2.2
 passive-interface GigabitEthernet0/2
 network 2.2.2.2 0.0.0.0 area 0
 network 10.0.12.0 0.0.0.3 area 0
 network 10.0.23.0 0.0.0.3 area 10`,
        showOutput: `R2-ABR# show ip ospf neighbor
Neighbor ID   Pri   State           Dead Time   Address      Interface
1.1.1.1       100   FULL/DR         00:00:34    10.0.12.1    GigabitEthernet0/0
3.3.3.3         1   FULL/BDR        00:00:36    10.0.23.2    GigabitEthernet0/1

R2-ABR# show ip route ospf
O     10.10.1.0/24 [110/2] via 10.0.12.1, 00:14:21, GigabitEthernet0/0
O     10.20.1.0/24 [110/2] via 10.0.23.2, 00:12:08, GigabitEthernet0/1`,
      },
      {
        nodeId: "r2",
        name: "R3-EDGE",
        role: "OSPF Area 10 / Backup Edge",
        address: "3.3.3.3/32",
        iosConfig: `hostname R3-EDGE
!
interface Loopback0
 ip address 3.3.3.3 255.255.255.255
!
interface GigabitEthernet0/0
 description Link_to_R2-ABR_Area10
 ip address 10.0.23.2 255.255.255.252
 no shutdown
!
interface GigabitEthernet0/1
 description Backup_Link_to_R4-EIGRP
 ip address 172.16.20.2 255.255.255.252
 no shutdown
!
interface GigabitEthernet0/2
 description Branch_LAN_10.20.1.0/24
 ip address 10.20.1.1 255.255.255.0
 no shutdown
!
router ospf 1
 router-id 3.3.3.3
 passive-interface GigabitEthernet0/2
 network 3.3.3.3 0.0.0.0 area 10
 network 10.0.23.0 0.0.0.3 area 10
 network 10.20.1.0 0.0.0.255 area 10
!
router eigrp 100
 eigrp router-id 3.3.3.3
 passive-interface GigabitEthernet0/2
 network 172.16.20.0 0.0.0.3
 no auto-summary`,
        showOutput: `R3-EDGE# show ip ospf neighbor
Neighbor ID   Pri   State           Dead Time   Address      Interface
2.2.2.2         1   FULL/DR         00:00:35    10.0.23.1    GigabitEthernet0/0

R3-EDGE# show ip route ospf
O IA  10.10.1.0/24 [110/3] via 10.0.23.1, 00:12:04, GigabitEthernet0/0
O IA  1.1.1.1/32   [110/3] via 10.0.23.1, 00:12:04, GigabitEthernet0/0

R3-EDGE# ping 10.10.1.1 source 10.20.1.1
Type escape sequence to abort.
Sending 5, 100-byte ICMP Echos to 10.10.1.1, timeout is 2 seconds:
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 1/2/4 ms`,
      },
      {
        nodeId: "r3",
        name: "R4-EIGRP",
        role: "EIGRP AS 100 Transit Router",
        address: "4.4.4.4/32",
        iosConfig: `hostname R4-EIGRP
!
interface Loopback0
 ip address 4.4.4.4 255.255.255.255
!
interface GigabitEthernet0/0
 description Link_to_R1-CORE_AS100
 ip address 172.16.10.2 255.255.255.252
 no shutdown
!
interface GigabitEthernet0/1
 description Backup_Link_to_R3-EDGE
 ip address 172.16.20.1 255.255.255.252
 no shutdown
!
interface GigabitEthernet0/2
 description EIGRP_Stub_LAN
 ip address 172.16.40.1 255.255.255.0
 no shutdown
!
router eigrp 100
 eigrp router-id 4.4.4.4
 passive-interface GigabitEthernet0/2
 network 4.4.4.4 0.0.0.0
 network 172.16.10.0 0.0.0.3
 network 172.16.20.0 0.0.0.3
 network 172.16.40.0 0.0.0.255
 no auto-summary`,
        showOutput: `R4-EIGRP# show ip eigrp neighbors
EIGRP-IPv4 Neighbors for AS(100)
H   Address                 Interface       Hold Uptime   SRTT   RTO  Q  Seq
1   172.16.20.2             Gi0/1             13 00:15:11   12   100  0   12
0   172.16.10.1             Gi0/0             11 00:18:40   14   100  0   19

R4-EIGRP# show ip eigrp topology 10.10.1.0/24
P 10.10.1.0/24, 1 successors, FD is 3072
        via 172.16.10.1 (3072/2816), GigabitEthernet0/0

R4-EIGRP# show ip route eigrp
D     10.10.1.0/24 [90/3072] via 172.16.10.1, 00:18:36, GigabitEthernet0/0`,
      },
    ],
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
    devices: [
      {
        nodeId: "d1",
        name: "DIST-1",
        role: "Primary Distribution / HSRP Active",
        address: "192.168.10.2/24 (Pri 120)",
        iosConfig: `hostname DIST-1
!
vlan 10
 name CAMPUS_DATA
!
interface range GigabitEthernet0/1 - 2
 description LACP_Peer_Link_to_DIST-2
 switchport trunk encapsulation dot1q
 switchport mode trunk
 channel-group 1 mode active
!
interface Port-channel1
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10
!
interface GigabitEthernet0/3
 description Uplink_to_ACC-SW1
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10
!
interface Vlan10
 description HSRP_Active_SVI
 ip address 192.168.10.2 255.255.255.0
 standby version 2
 standby 10 ip 192.168.10.1
 standby 10 priority 120
 standby 10 preempt
 no shutdown`,
        showOutput: `DIST-1# show standby brief
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Vl10        10   120 P Active  local           192.168.10.3    192.168.10.1

DIST-1# show etherchannel summary
Group  Port-channel  Protocol    Ports
------+-------------+-----------+---------------------------------------
1      Po1(SU)         LACP      Gi0/1(P)    Gi0/2(P)`,
      },
      {
        nodeId: "d2",
        name: "DIST-2",
        role: "Secondary Distribution / HSRP Standby",
        address: "192.168.10.3/24 (Pri 100)",
        iosConfig: `hostname DIST-2
!
vlan 10
 name CAMPUS_DATA
!
interface range GigabitEthernet0/1 - 2
 description LACP_Peer_Link_to_DIST-1
 switchport trunk encapsulation dot1q
 switchport mode trunk
 channel-group 1 mode active
!
interface Port-channel1
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10
!
interface GigabitEthernet0/3
 description Uplink_to_ACC-SW1
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10
!
interface Vlan10
 description HSRP_Standby_SVI
 ip address 192.168.10.3 255.255.255.0
 standby version 2
 standby 10 ip 192.168.10.1
 standby 10 priority 100
 standby 10 preempt
 no shutdown`,
        showOutput: `DIST-2# show standby brief
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Vl10        10   100 P Standby 192.168.10.2    local           192.168.10.1

DIST-2# show etherchannel summary
Group  Port-channel  Protocol    Ports
------+-------------+-----------+---------------------------------------
1      Po1(SU)         LACP      Gi0/1(P)    Gi0/2(P)`,
      },
      {
        nodeId: "vip",
        name: "VIP Gateway (HSRP Grp 10)",
        role: "Virtual First-Hop Gateway",
        address: "192.168.10.1 (vMAC 0000.0c9f.f00a)",
        iosConfig: `! Virtual Gateway Parameters (Shared between DIST-1 & DIST-2)
HSRP Version      : HSRPv2 (Multicast 224.0.0.102)
Group Number      : 10
Virtual IPv4      : 192.168.10.1/24
Virtual MAC       : 0000.0c9f.f00a
Active Gateway    : DIST-1 (192.168.10.2, Priority 120, Preempt)
Standby Gateway   : DIST-2 (192.168.10.3, Priority 100, Preempt)`,
        showOutput: `DIST-1# show standby Vlan10
Vlan10 - Group 10 (version 2)
  State is Active
    4 state changes, last state change 00:24:11
  Virtual IP address is 192.168.10.1
  Active virtual MAC address is 0000.0c9f.f00a
    Local virtual MAC address is 0000.0c9f.f00a (v2 default)
  Hello time 3 sec, hold time 10 sec
  Preemption enabled
  Active router is local
  Standby router is 192.168.10.3, priority 100 (expires in 8.421 sec)
  Priority 120 (configured 120)`,
      },
      {
        nodeId: "acc",
        name: "ACC-SW1",
        role: "Access Layer Switch",
        address: "LACP Port-Ch 1 + VLAN 10",
        iosConfig: `hostname ACC-SW1
!
vlan 10
 name CAMPUS_DATA
!
spanning-tree mode rapid-pvst
!
interface range GigabitEthernet0/1 - 2
 description Redundant_Trunk_Bundle_to_Distribution
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10
 channel-group 1 mode active
!
interface Port-channel1
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10
!
interface FastEthernet0/1
 description End_User_Access_Port
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast`,
        showOutput: `ACC-SW1# show etherchannel summary
Group  Port-channel  Protocol    Ports
------+-------------+-----------+---------------------------------------
1      Po1(SU)         LACP      Gi0/1(P)    Gi0/2(P)

ACC-SW1# show interfaces trunk
Port        Mode         Encapsulation  Status        Native vlan
Po1         on           802.1q         trunking      1

ACC-SW1# show arp | include 192.168.10.1
Internet  192.168.10.1            0   0000.0c9f.f00a  ARPA   Vlan10`,
      },
    ],
  },
];
