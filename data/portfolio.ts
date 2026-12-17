export interface CertificationTrack {
  id: string;
  title: string;
  scope: string;
  status: "Trained" | "Foundational";
}

export interface LabNode {
  id: string;
  label: string;
  role: string;
  subnet: string;
  x: number;
  y: number;
  kind: "isp" | "cloud" | "firewall" | "router" | "l3" | "switch" | "server" | "host";
}

export interface LabLink {
  from: string;
  to: string;
  label: string;
  fromIf?: string;
  toIf?: string;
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
  simulationScope: string;
  featured?: boolean;
  defaultDeviceId?: string;
  /** Optional GitHub repository / subfolder URL for .pkt, GNS3 projects, and lab READMEs */
  labRepoUrl?: string;
  summary: string;
  highlights: string[];
  troubleshootingTest: string;
  verificationTakeaway: string;
  protocols: string[];
  viewBoxWidth?: number;
  viewBoxHeight?: number;
  diagramImage?: string;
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
    title: "CCNP (Routing & Switching)",
    scope: "Multi-Area OSPF, EIGRP, BGP Basics, HSRP, VRRP & Path Control",
    status: "Trained",
  },
  {
    id: "fortinet-nse4",
    title: "Fortinet NSE 4 – FortiOS Administrator",
    scope: "Foundational training & basic hands-on lab exposure (zones, policies, NAT basics)",
    status: "Foundational",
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
      "FortiOS Firewall Basics",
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
    id: "campus-firewall",
    code: "LAB-01",
    title: "Enterprise Campus Network: Switching, OSPF & FortiGate",
    shortTitle: "Full Edge Lab",
    stack: "GNS3 Lab • Cisco IOS + FortiOS",
    simulationScope: "Simulated in GNS3 (Foundational FortiOS NSE 4 lab scope)",
    defaultDeviceId: "fgt",
    diagramImage: "/enterprise-campus-topology.png",
    summary:
      "Built a top-down enterprise campus topology from the ISP WAN perimeter down to segmented end-user VLANs, combining Layer 2 switching, OSPF Area 0 routing, and foundational FortiGate edge policies.",
    highlights: [
      "Segmented bottom-tier endpoints across VLAN 10 (Admin), VLAN 20 (Staff), and VLAN 30 (Guest) over 802.1Q trunks with RSTP and sticky Port Security.",
      "Configured Router-on-a-Stick Inter-VLAN gateways and OSPF Area 0 peering across the 10.10.10.0/30 core-to-firewall link.",
      "Implemented FortiGate edge zones (WAN, LAN, DMZ) with basic LAN-to-WAN Source NAT (PAT) and isolated DMZ web access.",
      "Applied Extended ACLs to isolate Guest traffic from Admin and verified end-to-end reachability via OSPF and FortiOS session tables.",
    ],
    troubleshootingTest:
      "Validated Guest-to-Admin Extended ACL drops on R1-CORE and confirmed Staff outbound SNAT translations in FGT-EDGE session tables while blocking DMZ-to-LAN initiation.",
    verificationTakeaway:
      "Expected vs. Verified: Default route 0.0.0.0/0 injects cleanly via OSPF Area 0 from FGT-EDGE to R1-CORE so Staff/Admin reach WAN via SNAT while Guest VLAN 30 hits ACL deny rules before exiting.",
    protocols: ["802.1Q & Port-Sec", "Inter-VLAN", "OSPF Area 0", "FortiGate NAT/Zones"],
    viewBoxHeight: 560,
    nodes: [
      { id: "isp", label: "ISP-WAN", role: "WAN Transit", subnet: "203.0.113.1/30", x: 200, y: 38, kind: "isp" },
      { id: "fgt", label: "FGT-EDGE", role: "FortiGate NGFW", subnet: "WAN / LAN / DMZ", x: 200, y: 166, kind: "firewall" },
      { id: "dmz", label: "DMZ-WEB", role: "DMZ Server", subnet: "172.16.10.10", x: 405, y: 166, kind: "server" },
      { id: "r1", label: "R1-CORE", role: "Inter-VLAN + OSPF", subnet: "10.10.10.1", x: 200, y: 294, kind: "router" },
      { id: "sw1", label: "SW-ACC1", role: "802.1Q + Port-Sec", subnet: "VLAN 10/20/30", x: 200, y: 422, kind: "switch" },
      { id: "pc1", label: "Admin", role: "VLAN 10", subnet: "192.168.10.10", x: 75, y: 522, kind: "host" },
      { id: "pc2", label: "Staff", role: "VLAN 20", subnet: "192.168.20.10", x: 200, y: 522, kind: "host" },
      { id: "pc3", label: "Guest", role: "VLAN 30", subnet: "192.168.30.10", x: 325, y: 522, kind: "host" },
    ],
    links: [
      { from: "isp", to: "fgt", label: "WAN .113.0/30", fromIf: "Gi0/0", toIf: "port1" },
      { from: "fgt", to: "dmz", label: "DMZ .10.0/24", fromIf: "port3", toIf: "eth0" },
      { from: "fgt", to: "r1", label: "OSPF Area 0", fromIf: "port2", toIf: "Gi0/1" },
      { from: "r1", to: "sw1", label: "802.1Q Trunk", fromIf: "Gi0/0.x", toIf: "Gi0/1" },
      { from: "sw1", to: "pc1", label: "VLAN 10", fromIf: "Fa0/1", toIf: "eth0" },
      { from: "sw1", to: "pc2", label: "VLAN 20", fromIf: "Fa0/5", toIf: "eth0" },
      { from: "sw1", to: "pc3", label: "VLAN 30", fromIf: "Fa0/9", toIf: "eth0" },
    ],
    devices: [
      {
        nodeId: "isp",
        name: "ISP-WAN",
        role: "Simulated ISP Uplink",
        address: "203.0.113.1/30",
        iosConfig: `hostname ISP-WAN
!
interface Loopback0
 description Simulated_Internet_Test_IP
 ip address 8.8.8.8 255.255.255.255
!
interface GigabitEthernet0/0
 description Uplink_to_FGT-EDGE_port1
 ip address 203.0.113.1 255.255.255.252
 no shutdown`,
        showOutput: `ISP-WAN# show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
Loopback0              8.8.8.8         YES manual up                    up
GigabitEthernet0/0     203.0.113.1     YES manual up                    up

ISP-WAN# ping 203.0.113.2 repeat 3
Type escape sequence to abort.
Sending 3, 100-byte ICMP Echos to 203.0.113.2, timeout is 2 seconds:
!!!
Success rate is 100 percent (3/3), round-trip min/avg/max = 1/1/2 ms`,
      },
      {
        nodeId: "fgt",
        name: "FGT-EDGE",
        role: "FortiGate Edge Firewall (FortiOS)",
        address: "WAN .113.2 | LAN 10.10.10.2 | DMZ 172.16.10.1",
        iosConfig: `config system interface
    edit "port1"
        set alias "WAN"
        set ip 203.0.113.2 255.255.255.252
        set allowaccess ping
    next
    edit "port2"
        set alias "LAN"
        set ip 10.10.10.2 255.255.255.252
        set allowaccess ping https ssh
    next
    edit "port3"
        set alias "DMZ"
        set ip 172.16.10.1 255.255.255.0
        set allowaccess ping
    next
end
!
config router static
    edit 1
        set dst 0.0.0.0 0.0.0.0
        set gateway 203.0.113.1
        set device "port1"
    next
end
!
config router ospf
    set router-id 10.10.10.2
    set default-information-originate enable
    config area
        edit 0.0.0.0
        next
    end
    config network
        edit 1
            set prefix 10.10.10.0 255.255.255.252
        next
    end
end
!
config firewall policy
    edit 1
        set name "LAN_to_WAN_Internet"
        set srcintf "port2"
        set dstintf "port1"
        set srcaddr "all"
        set dstaddr "all"
        set action accept
        set service "HTTP" "HTTPS" "DNS" "PING"
        set nat enable
    next
    edit 2
        set name "Admin_to_DMZ_Web"
        set srcintf "port2"
        set dstintf "port3"
        set srcaddr "VLAN10_Admin"
        set dstaddr "DMZ_WebServer"
        set action accept
        set service "HTTP" "HTTPS" "SSH"
    next
end`,
        showOutput: `FGT-EDGE # get router info ospf neighbor
OSPF process 0:
Neighbor ID     Pri   State           Dead Time   Address         Interface
10.10.10.1        1   Full/DR         00:00:35    10.10.10.1      port2

FGT-EDGE # get router info routing-table all
S*      0.0.0.0/0 [10/0] via 203.0.113.1, port1
C       10.10.10.0/30 is directly connected, port2
C       172.16.10.0/24 is directly connected, port3
O       192.168.10.0/24 [110/2] via 10.10.10.1, port2
O       192.168.20.0/24 [110/2] via 10.10.10.1, port2
O       192.168.30.0/24 [110/2] via 10.10.10.1, port2

FGT-EDGE # diagnose sys session list
session info: proto=6 state=01 expires=3580 use=4
hook=pre dir=org act=snat 192.168.20.10:51422->8.8.8.8:443(203.0.113.2:51422)
policy_id=1 (LAN_to_WAN_Internet)`,
      },
      {
        nodeId: "dmz",
        name: "DMZ-WEB",
        role: "Isolated DMZ Web Server",
        address: "172.16.10.10/24",
        iosConfig: `Host: DMZ-WEB (Connected to FGT-EDGE port3 [DMZ])
Security Zone   : DMZ (Isolated from LAN & Guest)
IPv4 Address    : 172.16.10.10
Subnet Mask     : 255.255.255.0
Default Gateway : 172.16.10.1 (FGT-EDGE port3)
Allowed Inbound : Admin VLAN 10 (HTTP/HTTPS/SSH via Policy 2)`,
        showOutput: `DMZ-WEB> ipconfig
IPv4 Address................: 172.16.10.10
Subnet Mask.................: 255.255.255.0
Default Gateway.............: 172.16.10.1

DMZ-WEB> ping 192.168.20.10 -n 2
Request timed out. (Blocked: Implicit Deny DMZ -> LAN)
Packets: Sent = 2, Received = 0, Lost = 2 (100% loss)`,
      },
      {
        nodeId: "r1",
        name: "R1-CORE",
        role: "Core Router (Inter-VLAN + OSPF)",
        address: "10.10.10.1/30 | V10/20/30 .1",
        iosConfig: `hostname R1-CORE
!
ip access-list extended GUEST_ISOLATION
 deny   ip 192.168.30.0 0.0.0.255 192.168.10.0 0.0.0.255
 deny   ip 192.168.30.0 0.0.0.255 192.168.20.0 0.0.0.255
 permit ip 192.168.30.0 0.0.0.255 any
!
interface GigabitEthernet0/1
 description Transit_to_FGT-EDGE_port2
 ip address 10.10.10.1 255.255.255.252
 no shutdown
!
interface GigabitEthernet0/0.10
 description Admin_VLAN10_Gateway
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0
!
interface GigabitEthernet0/0.20
 description Staff_VLAN20_Gateway
 encapsulation dot1Q 20
 ip address 192.168.20.1 255.255.255.0
!
interface GigabitEthernet0/0.30
 description Guest_VLAN30_Gateway
 encapsulation dot1Q 30
 ip address 192.168.30.1 255.255.255.0
 ip access-group GUEST_ISOLATION in
!
router ospf 1
 router-id 10.10.10.1
 passive-interface GigabitEthernet0/0.10
 passive-interface GigabitEthernet0/0.20
 passive-interface GigabitEthernet0/0.30
 network 10.10.10.0 0.0.0.3 area 0
 network 192.168.10.0 0.0.0.255 area 0
 network 192.168.20.0 0.0.0.255 area 0
 network 192.168.30.0 0.0.0.255 area 0`,
        showOutput: `R1-CORE# show ip ospf neighbor
Neighbor ID   Pri   State           Dead Time   Address      Interface
10.10.10.2      1   FULL/BDR        00:00:34    10.10.10.2   GigabitEthernet0/1

R1-CORE# show ip route ospf
O*E2  0.0.0.0/0 [110/1] via 10.10.10.2, 00:18:10, GigabitEthernet0/1

R1-CORE# show access-lists GUEST_ISOLATION
Extended IP access list GUEST_ISOLATION
    10 deny ip 192.168.30.0 0.0.0.255 192.168.10.0 0.0.0.255 (4 matches)
    20 deny ip 192.168.30.0 0.0.0.255 192.168.20.0 0.0.0.255
    30 permit ip 192.168.30.0 0.0.0.255 any (16 matches)`,
      },
      {
        nodeId: "sw1",
        name: "SW-ACC1",
        role: "Access Switch (802.1Q + Port Security)",
        address: "VLANs 10, 20, 30",
        iosConfig: `hostname SW-ACC1
!
spanning-tree mode rapid-pvst
!
vlan 10
 name ADMIN
vlan 20
 name STAFF
vlan 30
 name GUEST
vlan 99
 name NATIVE_UNUSED
!
interface GigabitEthernet0/1
 description Trunk_to_R1-CORE_Gi0/0
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,20,30
!
interface FastEthernet0/1
 description Admin_Host_Access
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
 spanning-tree bpduguard enable
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
 switchport port-security violation restrict
!
interface FastEthernet0/5
 description Staff_Host_Access
 switchport mode access
 switchport access vlan 20
 spanning-tree portfast
 spanning-tree bpduguard enable
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
!
interface FastEthernet0/9
 description Guest_Host_Access
 switchport mode access
 switchport access vlan 30
 spanning-tree portfast
 spanning-tree bpduguard enable`,
        showOutput: `SW-ACC1# show interfaces trunk
Port        Mode         Encapsulation  Status        Native vlan
Gi0/1       on           802.1q         trunking      99

Port        Vlans allowed on trunk
Gi0/1       10,20,30

SW-ACC1# show port-security
Secure Port  MaxSecureAddr  CurrentAddr  SecurityViolation  Security Action
Fa0/1                    2            1                  0         Restrict
Fa0/5                    2            1                  0         Shutdown`,
      },
      {
        nodeId: "pc1",
        name: "Admin (PC1)",
        role: "VLAN 10 Endpoint",
        address: "192.168.10.10/24",
        iosConfig: `Host: PC1-ADMIN (Connected to SW-ACC1 Fa0/1)
VLAN Assignment : VLAN 10 (ADMIN)
IPv4 Address    : 192.168.10.10
Subnet Mask     : 255.255.255.0
Default Gateway : 192.168.10.1 (R1-CORE Gi0/0.10)
Access Scope    : WAN Internet (NAT) + DMZ Admin`,
        showOutput: `PC1-ADMIN> ping 172.16.10.10 -n 2
Reply from 172.16.10.10: bytes=32 time=2ms TTL=126
Reply from 172.16.10.10: bytes=32 time=1ms TTL=126
Packets: Sent = 2, Received = 2, Lost = 0 (0% loss)

PC1-ADMIN> ping 8.8.8.8 -n 2
Reply from 8.8.8.8: bytes=32 time=3ms TTL=125
Packets: Sent = 2, Received = 2, Lost = 0 (0% loss)`,
      },
      {
        nodeId: "pc2",
        name: "Staff (PC2)",
        role: "VLAN 20 Endpoint",
        address: "192.168.20.10/24",
        iosConfig: `Host: PC2-STAFF (Connected to SW-ACC1 Fa0/5)
VLAN Assignment : VLAN 20 (STAFF)
IPv4 Address    : 192.168.20.10
Subnet Mask     : 255.255.255.0
Default Gateway : 192.168.20.1 (R1-CORE Gi0/0.20)
Access Scope    : WAN Internet via FortiGate SNAT`,
        showOutput: `PC2-STAFF> tracert 8.8.8.8
  1    <1 ms    <1 ms    192.168.20.1     (R1-CORE)
  2     1 ms     1 ms    10.10.10.2       (FGT-EDGE LAN)
  3     2 ms     2 ms    203.0.113.1      (ISP-WAN)
  4     3 ms     2 ms    8.8.8.8
Trace complete.`,
      },
      {
        nodeId: "pc3",
        name: "Guest (PC3)",
        role: "VLAN 30 Endpoint",
        address: "192.168.30.10/24",
        iosConfig: `Host: PC3-GUEST (Connected to SW-ACC1 Fa0/9)
VLAN Assignment : VLAN 30 (GUEST)
IPv4 Address    : 192.168.30.10
Subnet Mask     : 255.255.255.0
Default Gateway : 192.168.30.1 (R1-CORE Gi0/0.30)
ACL Policy      : Isolated from VLAN 10 & VLAN 20`,
        showOutput: `PC3-GUEST> ping 192.168.10.10 -n 2
Reply from 192.168.30.1: Destination host unreachable. (ACL Blocked)

PC3-GUEST> ping 8.8.8.8 -n 2
Reply from 8.8.8.8: bytes=32 time=3ms TTL=125
Packets: Sent = 2, Received = 2, Lost = 0 (0% loss)`,
      },
    ],
  },
  {
    id: "dynamic-routing",
    code: "LAB-02",
    title: "Multi-Area Dynamic Routing Deployment (OSPF & EIGRP)",
    shortTitle: "OSPF & EIGRP",
    stack: "Cisco IOS • GNS3 & Packet Tracer",
    simulationScope: "Simulated multi-router lab built in GNS3 and Cisco Packet Tracer",
    defaultDeviceId: "r1",
    diagramImage: "/ospf-eigrp-dynamic-routing-topology.png",
    summary:
      "Configured and verified multi-area OSPF (Area 0 backbone and Area 10 stub branch) alongside EIGRP topologies to establish loop-free dynamic path calculation and predictable failover.",
    highlights: [
      "Engineered OSPF backbone Area 0 and branch Area 10 with explicit router-id assignment and passive access interfaces.",
      "Verified neighbor adjacency formation (FULL state), LSDB synchronization, and ABR inter-area route propagation.",
      "Built parallel EIGRP autonomous system lab testing feasible successor failover and metric calculation.",
      "Validated convergence and path determinism via Ping, Traceroute, and IOS neighbor/route inspection commands.",
    ],
    troubleshootingTest:
      "Tested link-down simulation on Area 0 transit Gi0/0 to inspect OSPF SPF recalculation and verified EIGRP Feasible Successor immediate convergence in topology tables.",
    verificationTakeaway:
      "Expected vs. Verified: R2-ABR advertises Type-3 inter-area routes (O IA) cleanly between Area 0 and Area 10 with FULL/DR-BDR neighbor states, while passive LAN ports avoid unnecessary Hello traffic.",
    protocols: ["Multi-Area OSPF", "EIGRP", "DR/BDR", "SPF Convergence"],
    viewBoxHeight: 305,
    nodes: [
      { id: "r0", label: "R1-CORE", role: "Area 0 DR", subnet: "1.1.1.1/32", x: 115, y: 60, kind: "router" },
      { id: "r1", label: "R2-ABR", role: "Area 0 / 10", subnet: "2.2.2.2/32", x: 365, y: 60, kind: "router" },
      { id: "r2", label: "R3-EDGE", role: "Area 10", subnet: "3.3.3.3/32", x: 365, y: 238, kind: "router" },
      { id: "r3", label: "R4-EIGRP", role: "AS 100", subnet: "4.4.4.4/32", x: 115, y: 238, kind: "router" },
    ],
    links: [
      { from: "r0", to: "r1", label: "Area 0", fromIf: "Gi0/0", toIf: "Gi0/0" },
      { from: "r1", to: "r2", label: "Area 10", fromIf: "Gi0/1", toIf: "Gi0/0" },
      { from: "r0", to: "r3", label: "EIGRP 100", fromIf: "Gi0/1", toIf: "Gi0/0" },
      { from: "r3", to: "r2", label: "Backup", fromIf: "Gi0/1", toIf: "Gi0/1" },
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
    stack: "Cisco IOS • GNS3 & Packet Tracer",
    simulationScope: "Simulated campus HA lab built in GNS3 and Cisco Packet Tracer",
    defaultDeviceId: "d1",
    diagramImage: "/hsrp-etherchannel-redundancy-topology.png",
    summary:
      "Built high-availability campus core uplinks combining LACP EtherChannel bundling with HSRP first-hop gateway redundancy to maintain sub-second uplink tolerance and deterministic active gateway selection.",
    highlights: [
      "Configured HSRP Group 10 with priority tuning (120 vs 100) and preempt enabled for predictable active gateway recovery.",
      "Bundled redundant physical switch uplinks into Port-Channel 1 using IEEE 802.3ad LACP active negotiation.",
      "Eliminated single points of failure across distribution-to-access links without STP blocking available bandwidth.",
      "Tested simulated link and primary-router failure to validate standby takeover and continuous ICMP reachability.",
    ],
    troubleshootingTest:
      "Shut down DIST-1 SVI Vlan10 and individual LACP member Gi0/1 to verify sub-second Port-Channel resilience (Po1 stays SU) and seamless HSRP Standby takeover.",
    verificationTakeaway:
      "Expected vs. Verified: Hosts resolve VIP 192.168.10.1 to HSRPv2 virtual MAC 0000.0c9f.f00a, keeping ARP caches valid when DIST-2 takes Active ownership or one bundled uplink fails.",
    protocols: ["HSRP", "LACP (802.3ad)", "Preemption", "High Availability"],
    viewBoxHeight: 332,
    nodes: [
      { id: "d1", label: "DIST-1", role: "HSRP Active", subnet: "Pri 120", x: 115, y: 58, kind: "router" },
      { id: "d2", label: "DIST-2", role: "HSRP Standby", subnet: "Pri 100", x: 365, y: 58, kind: "router" },
      { id: "vip", label: "VIP Gateway", role: "192.168.10.1", subnet: "HSRP Grp 10", x: 240, y: 162, kind: "router" },
      { id: "acc", label: "ACC-SW1", role: "Port-Ch 1", subnet: "LACP Active", x: 240, y: 278, kind: "switch" },
    ],
    links: [
      { from: "d1", to: "d2", label: "LACP", fromIf: "Po1", toIf: "Po1" },
      { from: "d1", to: "vip", label: "Active", fromIf: "Vl10", toIf: "HSRP" },
      { from: "d2", to: "vip", label: "Standby", fromIf: "Vl10", toIf: "HSRP" },
      { from: "vip", to: "acc", label: "2x1G Trunk", fromIf: "Gi0/3", toIf: "Po1" },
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
  {
    id: "dual-isp-ha",
    code: "LAB-04",
    title: "Dual-ISP BGP Edge, HA Firewalls & Core Redundancy",
    shortTitle: "Dual-ISP HA",
    stack: "GNS3 Lab • Cisco IOS + FortiOS HA",
    simulationScope: "Simulated GNS3 topology (Foundational FortiOS HA & edge BGP lab exposure)",
    featured: true,
    defaultDeviceId: "fgt1",
    diagramImage: "/dual-isp-ha-edge-topology.png",
    summary:
      "Multi-homed enterprise perimeter linking dual ISPs via eBGP/iBGP, an Active/Passive FortiGate HA firewall pair, and VRRP/LACP core switches for zero single point of failure.",
    highlights: [
      "Configured dual-ISP eBGP edge peering (AS 65101 & AS 65202) with iBGP synchronization and Local Preference (200 vs 100) for primary path selection.",
      "Designed Active/Passive FortiGate FGCP HA firewall cluster synchronized over dedicated ha1/ha2 heartbeat interfaces.",
      "Engineered dual Layer-3 core switches with LACP Port-Channel 1 trunks and VRRP first-hop redundancy (Pri 120 vs 100).",
      "Connected Server Farm (VLAN 50), Finance (VLAN 10), and HR (VLAN 20) endpoints with dual-homed server resilience.",
    ],
    troubleshootingTest:
      "Simulated ISP-1 eBGP peer drop on EDGE-R1 and verified iBGP convergence failing over outbound traffic to ISP-2 (LP 100) alongside FortiGate FGCP HA heartbeat state checks.",
    verificationTakeaway:
      "Expected vs. Verified: EDGE-R1 prefers ISP-1 (LocalPref 200 > 100), FGT-PRI holds Active HA ownership while syncing sessions to FGT-SEC, and CORE-SW1 stays VRRP Master.",
    protocols: ["eBGP / iBGP", "FortiGate HA", "VRRP & LACP", "Core Redundancy"],
    viewBoxWidth: 600,
    viewBoxHeight: 560,
    nodes: [
      { id: "isp1", label: "ISP-1", role: "AS 65101", subnet: "198.51.100.1", x: 175, y: 40, kind: "isp" },
      { id: "isp2", label: "ISP-2", role: "AS 65202", subnet: "203.0.113.1", x: 425, y: 40, kind: "isp" },
      { id: "er1", label: "EDGE-R1", role: "BGP LP 200", subnet: "AS 65001", x: 175, y: 166, kind: "router" },
      { id: "er2", label: "EDGE-R2", role: "BGP LP 100", subnet: "AS 65001", x: 425, y: 166, kind: "router" },
      { id: "fgt1", label: "FGT-PRI", role: "HA Active", subnet: "10.10.1.2", x: 175, y: 292, kind: "firewall" },
      { id: "fgt2", label: "FGT-SEC", role: "HA Passive", subnet: "10.10.2.2", x: 425, y: 292, kind: "firewall" },
      { id: "cs1", label: "CORE-SW1", role: "VRRP Active", subnet: "10.0.0.1", x: 175, y: 418, kind: "l3" },
      { id: "cs2", label: "CORE-SW2", role: "VRRP Standby", subnet: "10.0.0.2", x: 425, y: 418, kind: "l3" },
      { id: "app", label: "App Server", role: "VLAN 50", subnet: "10.50.0.10", x: 100, y: 524, kind: "server" },
      { id: "fin", label: "Finance PC", role: "VLAN 10", subnet: "10.10.0.10", x: 300, y: 524, kind: "host" },
      { id: "hr", label: "HR PC", role: "VLAN 20", subnet: "10.20.0.10", x: 500, y: 524, kind: "host" },
    ],
    links: [
      { from: "isp1", to: "er1", label: "eBGP 65101", fromIf: "Gi0/0", toIf: "Gi0/0" },
      { from: "isp2", to: "er2", label: "eBGP 65202", fromIf: "Gi0/0", toIf: "Gi0/0" },
      { from: "er1", to: "er2", label: "iBGP Mesh", fromIf: "Gi0/2", toIf: "Gi0/2" },
      { from: "er1", to: "fgt1", label: "10.10.1.0/30", fromIf: "Gi0/1", toIf: "port1" },
      { from: "er2", to: "fgt2", label: "10.10.2.0/30", fromIf: "Gi0/1", toIf: "port1" },
      { from: "fgt1", to: "fgt2", label: "FGCP HA Sync", fromIf: "ha1", toIf: "ha1" },
      { from: "fgt1", to: "cs1", label: "OSPF Area 0", fromIf: "port2", toIf: "Te1/0/1" },
      { from: "fgt2", to: "cs2", label: "HA Failover", fromIf: "port2", toIf: "Te1/0/1" },
      { from: "cs1", to: "cs2", label: "LACP + VRRP", fromIf: "Po1", toIf: "Po1" },
      { from: "cs1", to: "app", label: "VLAN 50", fromIf: "Gi0/10", toIf: "eth0" },
      { from: "cs1", to: "fin", label: "VLAN 10", fromIf: "Gi0/11", toIf: "eth0" },
      { from: "cs2", to: "hr", label: "VLAN 20", fromIf: "Gi0/12", toIf: "eth0" },
    ],
    devices: [
      {
        nodeId: "isp1",
        name: "ISP-1 (Primary)",
        role: "Upstream BGP Peer AS 65101",
        address: "198.51.100.1/30",
        iosConfig: `hostname ISP-1
!
interface GigabitEthernet0/0
 description To_EDGE-R1_Gi0/0
 ip address 198.51.100.1 255.255.255.252
 no shutdown
!
router bgp 65101
 neighbor 198.51.100.2 remote-as 65001
 network 0.0.0.0`,
        showOutput: `ISP-1# show ip bgp summary
Neighbor        V    AS MsgRcvd MsgSent   State/PfxRcd
198.51.100.2    4 65001     142     145        2`,
      },
      {
        nodeId: "isp2",
        name: "ISP-2 (Backup)",
        role: "Upstream BGP Peer AS 65202",
        address: "203.0.113.1/30",
        iosConfig: `hostname ISP-2
!
interface GigabitEthernet0/0
 description To_EDGE-R2_Gi0/0
 ip address 203.0.113.1 255.255.255.252
 no shutdown
!
router bgp 65202
 neighbor 203.0.113.2 remote-as 65001
 network 0.0.0.0`,
        showOutput: `ISP-2# show ip bgp summary
Neighbor        V    AS MsgRcvd MsgSent   State/PfxRcd
203.0.113.2     4 65001      98      99        2`,
      },
      {
        nodeId: "er1",
        name: "EDGE-R1 (Primary)",
        role: "Primary Edge BGP Router",
        address: "198.51.100.2 | 10.10.1.1",
        iosConfig: `hostname EDGE-R1
!
interface GigabitEthernet0/0
 ip address 198.51.100.2 255.255.255.252
interface GigabitEthernet0/1
 ip address 10.10.1.1 255.255.255.252
interface GigabitEthernet0/2
 ip address 10.0.0.1 255.255.255.252
!
route-map ISP1_LOCAL_PREF permit 10
 set local-preference 200
!
router bgp 65001
 neighbor 198.51.100.1 remote-as 65101
 neighbor 198.51.100.1 route-map ISP1_LOCAL_PREF in
 neighbor 10.0.0.2 remote-as 65001
 neighbor 10.0.0.2 next-hop-self`,
        showOutput: `EDGE-R1# show ip bgp
   Network          Next Hop       LocPrf Weight Path
*> 0.0.0.0          198.51.100.1      200      0 65101 i
* i                 203.0.113.1       100      0 65202 i`,
      },
      {
        nodeId: "er2",
        name: "EDGE-R2 (Backup)",
        role: "Secondary Edge BGP Router",
        address: "203.0.113.2 | 10.10.2.1",
        iosConfig: `hostname EDGE-R2
!
interface GigabitEthernet0/0
 ip address 203.0.113.2 255.255.255.252
interface GigabitEthernet0/1
 ip address 10.10.2.1 255.255.255.252
interface GigabitEthernet0/2
 ip address 10.0.0.2 255.255.255.252
!
router bgp 65001
 neighbor 203.0.113.1 remote-as 65202
 neighbor 10.0.0.1 remote-as 65001`,
        showOutput: `EDGE-R2# show ip bgp
   Network          Next Hop       LocPrf Weight Path
*>i0.0.0.0          198.51.100.1      200      0 65101 i
*                   203.0.113.1       100      0 65202 i`,
      },
      {
        nodeId: "fgt1",
        name: "FGT-PRI (Active)",
        role: "FortiGate HA Primary",
        address: "port1 10.10.1.2 | port2 10.99.0.1",
        iosConfig: `config system ha
    set mode a-p
    set group-name "HQ-FGCP-HA"
    set priority 200
    set hbdev "ha1" 50 "ha2" 50
end
!
config firewall policy
    edit 1
        set name "Corp_LAN_to_WAN"
        set srcintf "port2"
        set dstintf "port1"
        set action accept
        set nat enable
    next
end`,
        showOutput: `FGT-PRI # get system ha status
HA Health Status: OK
Model: FortiGate-VM64 | Mode: a-p
Master: FGT-PRI (Priority 200)
Slave : FGT-SEC (Priority 100)`,
      },
      {
        nodeId: "fgt2",
        name: "FGT-SEC (Passive)",
        role: "FortiGate HA Standby",
        address: "Sync via ha1/ha2",
        iosConfig: `config system ha
    set mode a-p
    set group-name "HQ-FGCP-HA"
    set priority 100
    set hbdev "ha1" 50 "ha2" 50
end`,
        showOutput: `FGT-SEC # get system ha status
Config sync status: in-sync
Session pickup    : enabled
Peer state        : Standby (Ready for Failover)`,
      },
      {
        nodeId: "cs1",
        name: "CORE-SW1 (Active)",
        role: "Core L3 Switch (VRRP Pri 120)",
        address: "SVI V10/V20/V50",
        iosConfig: `interface Port-channel1
 switchport trunk encapsulation dot1q
 switchport mode trunk
!
interface Vlan10
 ip address 10.10.0.2 255.255.255.0
 vrrp 10 ip 10.10.0.1
 vrrp 10 priority 120`,
        showOutput: `CORE-SW1# show vrrp brief
Interface  Grp Pri Time  Own Pre State   Master addr     Group addr
Vl10       10  120 3531       Y  Master  10.10.0.2       10.10.0.1
Vl50       50  120 3531       Y  Master  10.50.0.2       10.50.0.1`,
      },
      {
        nodeId: "cs2",
        name: "CORE-SW2 (Standby)",
        role: "Core L3 Switch (VRRP Pri 100)",
        address: "SVI V10/V20/V50",
        iosConfig: `interface Vlan10
 ip address 10.10.0.3 255.255.255.0
 vrrp 10 ip 10.10.0.1
 vrrp 10 priority 100`,
        showOutput: `CORE-SW2# show etherchannel summary
Group  Port-channel  Protocol    Ports
1      Po1(SU)         LACP      Gi0/1(P)   Gi0/2(P)`,
      },
      {
        nodeId: "app",
        name: "App Server",
        role: "Dual-Homed Server (VLAN 50)",
        address: "10.50.0.10/24",
        iosConfig: `Host: APP-SRV-01 (VLAN 50)
IP: 10.50.0.10/24 | GW: 10.50.0.1 (VRRP VIP)`,
        showOutput: `APP-SRV-01> tracert 8.8.8.8
  1   1 ms   10.50.0.1     (CORE-SW1 VRRP)
  2   1 ms   10.99.0.1     (FGT-PRI Active)
  3   2 ms   198.51.100.1  (ISP-1 Primary)`,
      },
      {
        nodeId: "fin",
        name: "Finance PC",
        role: "VLAN 10 Workstation",
        address: "10.10.0.10/24",
        iosConfig: `Host: FIN-PC (VLAN 10)
IP: 10.10.0.10/24 | GW: 10.10.0.1 (VRRP VIP)`,
        showOutput: `FIN-PC> ping 10.50.0.10 -n 2
Reply from 10.50.0.10: bytes=32 time<1ms TTL=127`,
      },
      {
        nodeId: "hr",
        name: "HR PC",
        role: "VLAN 20 Workstation",
        address: "10.20.0.10/24",
        iosConfig: `Host: HR-PC (VLAN 20)
IP: 10.20.0.10/24 | GW: 10.20.0.1 (VRRP VIP)`,
        showOutput: `HR-PC> ping 10.10.0.10 -n 2
Reply from 10.10.0.10: bytes=32 time<1ms TTL=127`,
      },
    ],
  },
  {
    id: "hq-branch-vpn",
    code: "LAB-05",
    title: "HQ-to-Branch Hybrid WAN & Site-to-Site IPsec VPN",
    shortTitle: "HQ–Branch VPN",
    stack: "GNS3 Lab • FortiOS IKEv2 + Cisco IOS",
    simulationScope: "Simulated GNS3 multi-site lab (Foundational FortiOS IPsec VPN & NAT exposure)",
    defaultDeviceId: "fq_hq",
    diagramImage: "/hq-branch-ipsec-vpn-topology.png",
    summary:
      "Multi-site enterprise architecture linking Headquarters and a remote Branch Office over an encrypted IKEv2 Route-Based IPsec VPN while maintaining direct local WAN breakout for Branch Internet traffic.",
    highlights: [
      "Configured Route-Based IPsec VPN (IKEv2 / AES-256 / SHA-256) between HQ FortiGate (FGT-HQ) and Branch FortiGate (FGT-BR1).",
      "Advertised HQ internal subnets (10.10.0.0/16) and Branch subnets (10.20.0.0/16) across tunnel interfaces (169.254.1.0/30).",
      "Segmented HQ ERP/Admin VLANs behind HQ-CORE (OSPF) and Branch User/Warehouse POS VLANs behind BR-SW1.",
      "Enabled direct Branch WAN NAT breakout while permitting only Branch User VLAN 30 to reach HQ ERP Server over VPN.",
    ],
    troubleshootingTest:
      "Tested Phase 1/Phase 2 tunnel bring-up with diagnose vpn tunnel list and confirmed Warehouse POS VLAN 40 pings to HQ ERP timeout per selective VPN policy while Branch PC VLAN 30 succeeds.",
    verificationTakeaway:
      "Expected vs. Verified: IKEv2 SA establishes AES-256/SHA-256 selectors across tun-br1 <-> tun-hq, letting Branch VLAN 30 reach HQ ERP 10.10.10.10 while isolating POS VLAN 40.",
    protocols: ["IPsec IKEv2", "Site-to-Site VTI", "OSPF + VLANs", "Branch NAT"],
    viewBoxWidth: 600,
    viewBoxHeight: 550,
    nodes: [
      { id: "isp", label: "ISP-WAN", role: "Internet WAN", subnet: "203.0.113.1", x: 300, y: 40, kind: "isp" },
      { id: "fq_hq", label: "FGT-HQ", role: "HQ Firewall", subnet: "port1 .113.2", x: 155, y: 166, kind: "firewall" },
      { id: "fq_br", label: "FGT-BR1", role: "Branch FW", subnet: "wan1 .100.2", x: 445, y: 166, kind: "firewall" },
      { id: "hq_rtr", label: "HQ-CORE", role: "OSPF + ROAS", subnet: "10.10.0.2", x: 155, y: 292, kind: "router" },
      { id: "hq_sw", label: "HQ-SW1", role: "HQ Access", subnet: "VLAN 10/20", x: 155, y: 412, kind: "switch" },
      { id: "br_sw", label: "BR-SW1", role: "Branch Switch", subnet: "VLAN 30/40", x: 445, y: 412, kind: "switch" },
      { id: "hq_erp", label: "HQ ERP", role: "VLAN 10", subnet: "10.10.10.10", x: 80, y: 516, kind: "server" },
      { id: "hq_adm", label: "HQ Admin", role: "VLAN 20", subnet: "10.10.20.10", x: 225, y: 516, kind: "host" },
      { id: "br_pc", label: "Branch PC", role: "VLAN 30", subnet: "10.20.30.10", x: 375, y: 516, kind: "host" },
      { id: "br_pos", label: "POS Term", role: "VLAN 40", subnet: "10.20.40.10", x: 520, y: 516, kind: "host" },
    ],
    links: [
      { from: "isp", to: "fq_hq", label: "HQ WAN", fromIf: "Gi0/1", toIf: "port1" },
      { from: "isp", to: "fq_br", label: "BR WAN", fromIf: "Gi0/2", toIf: "wan1" },
      { from: "fq_hq", to: "fq_br", label: "IPsec IKEv2 Tunnel", fromIf: "tun-br1", toIf: "tun-hq" },
      { from: "fq_hq", to: "hq_rtr", label: "OSPF Area 0", fromIf: "port2", toIf: "Gi0/0" },
      { from: "hq_rtr", to: "hq_sw", label: "802.1Q Trunk", fromIf: "Gi0/1", toIf: "Gi0/1" },
      { from: "fq_br", to: "br_sw", label: "VLAN 30/40 Trunk", fromIf: "internal1", toIf: "Gi0/1" },
      { from: "hq_sw", to: "hq_erp", label: "VLAN 10", fromIf: "Fa0/1", toIf: "eth0" },
      { from: "hq_sw", to: "hq_adm", label: "VLAN 20", fromIf: "Fa0/5", toIf: "eth0" },
      { from: "br_sw", to: "br_pc", label: "VLAN 30", fromIf: "Fa0/1", toIf: "eth0" },
      { from: "br_sw", to: "br_pos", label: "VLAN 40", fromIf: "Fa0/2", toIf: "eth0" },
    ],
    devices: [
      {
        nodeId: "isp",
        name: "ISP-WAN",
        role: "Simulated Internet Backbone",
        address: "HQ .113.1 | BR .100.1",
        iosConfig: `hostname ISP-WAN
!
interface GigabitEthernet0/1
 ip address 203.0.113.1 255.255.255.252
interface GigabitEthernet0/2
 ip address 198.51.100.1 255.255.255.252`,
        showOutput: `ISP-WAN# show ip route connected
C    203.0.113.0/30 is directly connected, GigabitEthernet0/1
C    198.51.100.0/30 is directly connected, GigabitEthernet0/2`,
      },
      {
        nodeId: "fq_hq",
        name: "FGT-HQ",
        role: "HQ FortiGate IPsec Gateway",
        address: "WAN .113.2 | Tunnel 169.254.1.1",
        iosConfig: `config vpn ipsec phase1-interface
    edit "tun-br1"
        set interface "port1"
        set ike-version 2
        set peertype any
        set proposal aes256-sha256
        set remote-gw 198.51.100.2
    next
end
config vpn ipsec phase2-interface
    edit "tun-br1-p2"
        set phase1name "tun-br1"
        set proposal aes256-sha256
    next
end
config router static
    edit 10
        set dst 10.20.0.0 255.255.0.0
        set device "tun-br1"
    next
end`,
        showOutput: `FGT-HQ # get vpn ipsec tunnel summary
'tun-br1' 198.51.100.2:0  selectors(total,up): 1/1  rx(pkt): 1240  tx(pkt): 1238`,
      },
      {
        nodeId: "fq_br",
        name: "FGT-BR1",
        role: "Branch FortiGate IPsec Peer",
        address: "WAN .100.2 | Tunnel 169.254.1.2",
        iosConfig: `config vpn ipsec phase1-interface
    edit "tun-hq"
        set interface "wan1"
        set ike-version 2
        set proposal aes256-sha256
        set remote-gw 203.0.113.2
    next
end
config router static
    edit 10
        set dst 10.10.0.0 255.255.0.0
        set device "tun-hq"
    next
end`,
        showOutput: `FGT-BR1 # diagnose vpn tunnel list
name=tun-hq ver=2 serial=1 198.51.100.2:4500->203.0.113.2:4500
  proxyid=tun-hq-p2 sa=1 enc=aes-256 auth=sha256`,
      },
      {
        nodeId: "hq_rtr",
        name: "HQ-CORE",
        role: "HQ Router (OSPF + Inter-VLAN)",
        address: "10.10.0.2/30 | V10/20 .1",
        iosConfig: `router ospf 1
 router-id 10.10.0.2
 network 10.10.0.0 0.0.0.3 area 0
 network 10.10.10.0 0.0.0.255 area 0
 network 10.10.20.0 0.0.0.255 area 0`,
        showOutput: `HQ-CORE# show ip ospf neighbor
Neighbor ID   Pri State    Address    Interface
10.10.0.1       1 FULL/DR  10.10.0.1  Gi0/0`,
      },
      {
        nodeId: "hq_sw",
        name: "HQ-SW1",
        role: "HQ Access Switch",
        address: "VLAN 10 / VLAN 20",
        iosConfig: `interface Gi0/1
 switchport mode trunk
 switchport trunk allowed vlan 10,20`,
        showOutput: `HQ-SW1# show vlan brief
10  HQ_SERVERS  active  Fa0/1
20  HQ_ADMIN    active  Fa0/5`,
      },
      {
        nodeId: "br_sw",
        name: "BR-SW1",
        role: "Branch Access Switch",
        address: "VLAN 30 / VLAN 40",
        iosConfig: `interface Gi0/1
 switchport mode trunk
 switchport trunk allowed vlan 30,40`,
        showOutput: `BR-SW1# show vlan brief
30  BR_USERS    active  Fa0/1
40  POS_TERM    active  Fa0/2`,
      },
      {
        nodeId: "hq_erp",
        name: "HQ ERP Server",
        role: "HQ Internal App (VLAN 10)",
        address: "10.10.10.10/24",
        iosConfig: `Host: HQ-ERP-01 (VLAN 10)
IP: 10.10.10.10/24 | GW: 10.10.10.1`,
        showOutput: `HQ-ERP-01> ping 10.20.30.10 -n 2
Reply from 10.20.30.10: bytes=32 time=11ms TTL=125`,
      },
      {
        nodeId: "hq_adm",
        name: "HQ Admin PC",
        role: "HQ Admin (VLAN 20)",
        address: "10.10.20.10/24",
        iosConfig: `Host: HQ-ADMIN (VLAN 20)
IP: 10.10.20.10/24 | GW: 10.10.20.1`,
        showOutput: `HQ-ADMIN> ping 10.10.10.10 -n 2
Reply from 10.10.10.10: bytes=32 time<1ms TTL=127`,
      },
      {
        nodeId: "br_pc",
        name: "Branch User PC",
        role: "Remote Branch PC (VLAN 30)",
        address: "10.20.30.10/24",
        iosConfig: `Host: BR-PC-01 (VLAN 30)
IP: 10.20.30.10/24 | GW: 10.20.30.1 (FGT-BR1)`,
        showOutput: `BR-PC-01> tracert 10.10.10.10
  1   1 ms   10.20.30.1     (FGT-BR1)
  2  10 ms   169.254.1.1    (IPsec -> FGT-HQ)
  3  11 ms   10.10.10.10    (HQ ERP Server)`,
      },
      {
        nodeId: "br_pos",
        name: "Warehouse POS",
        role: "Isolated Branch POS (VLAN 40)",
        address: "10.20.40.10/24",
        iosConfig: `Host: BR-POS-01 (VLAN 40)
IP: 10.20.40.10/24 | Local Internet Only`,
        showOutput: `BR-POS-01> ping 10.10.10.10 -n 2
Request timed out. (VPN Policy Restricted to VLAN 30)`,
      },
    ],
  },
  {
    id: "three-tier-campus",
    code: "LAB-06",
    title: "Three-Tier Enterprise Campus & Multi-Server DMZ",
    shortTitle: "3-Tier + DMZ",
    stack: "GNS3 Lab • Cisco IOS + FortiOS",
    simulationScope: "Simulated GNS3 collapsed-core lab (Foundational FortiOS multi-zone exposure)",
    featured: true,
    defaultDeviceId: "d1",
    diagramImage: "/three-tier-campus-dmz-topology.png",
    summary:
      "Full 12-device collapsed-core 3-tier enterprise campus combining perimeter FortiOS zones, a dedicated multi-server DMZ switch, redundant Distribution L3 switches (HSRP + LACP + RSTP), and dual building access switches.",
    highlights: [
      "Designed collapsed-core Distribution switches (DIST-SW1/2) with LACP Port-Channel 1, HSRP active/standby gateways, and Rapid-PVST Root priority tuning.",
      "Wired criss-cross redundant uplinks from Building A & Building B access switches to preserve connectivity during switch or link failure.",
      "Isolated Web (172.16.10.10) and DNS/Mail Relay (172.16.10.20) inside a dedicated DMZ switch segment off FortiGate port3.",
      "Enforced Switch Port Security and BPDU Guard at access ports alongside dedicated VLAN 99 out-of-band NMS management.",
    ],
    troubleshootingTest:
      "Verified DIST-SW1 holds deterministic Rapid-PVST Root Bridge ownership via priority tuning and confirmed DMZ DNS relay attempts toward internal VLAN 10 fail per firewall zone isolation.",
    verificationTakeaway:
      "Expected vs. Verified: Rapid-PVST aligns Root Bridge with HSRP Active DIST-SW1 (preventing suboptimal Layer-2 paths), while FortiGate isolates DMZ-to-LAN traffic.",
    protocols: ["3-Tier Campus", "LACP + HSRP", "RSTP Root", "Multi-Server DMZ"],
    viewBoxWidth: 600,
    viewBoxHeight: 560,
    nodes: [
      { id: "isp", label: "ISP-WAN", role: "WAN Edge", subnet: "203.0.113.1", x: 210, y: 38, kind: "isp" },
      { id: "fw", label: "FGT-PERIM", role: "Perimeter NGFW", subnet: "WAN/LAN/DMZ", x: 210, y: 162, kind: "firewall" },
      { id: "dmz_sw", label: "DMZ-SW", role: "DMZ VLAN 5", subnet: "172.16.10.0/24", x: 375, y: 162, kind: "switch" },
      { id: "dmz_web", label: "Web Server", role: "DMZ Port 443", subnet: "172.16.10.10", x: 525, y: 118, kind: "server" },
      { id: "dmz_dns", label: "DNS Relay", role: "DMZ Port 53", subnet: "172.16.10.20", x: 525, y: 206, kind: "server" },
      { id: "d1", label: "DIST-SW1", role: "HSRP Active", subnet: "RSTP Root Pri", x: 130, y: 290, kind: "l3" },
      { id: "d2", label: "DIST-SW2", role: "HSRP Standby", subnet: "RSTP Root Sec", x: 295, y: 290, kind: "l3" },
      { id: "swa", label: "BLDG-A-SW", role: "VLAN 10/20", subnet: "BPDU Guard", x: 130, y: 416, kind: "switch" },
      { id: "swb", label: "BLDG-B-SW", role: "VLAN 30/99", subnet: "Port-Security", x: 295, y: 416, kind: "switch" },
      { id: "eng", label: "Eng PC", role: "VLAN 10", subnet: "10.10.10.10", x: 75, y: 522, kind: "host" },
      { id: "sales", label: "Sales PC", role: "VLAN 20", subnet: "10.10.20.10", x: 195, y: 522, kind: "host" },
      { id: "nms", label: "NMS / Staff", role: "V30 / V99", subnet: "10.10.99.10", x: 350, y: 522, kind: "server" },
    ],
    links: [
      { from: "isp", to: "fw", label: "WAN .113.0/30", fromIf: "Gi0/0", toIf: "port1" },
      { from: "fw", to: "dmz_sw", label: "DMZ Zone", fromIf: "port3", toIf: "Gi0/1" },
      { from: "dmz_sw", to: "dmz_web", label: "VLAN 5", fromIf: "Fa0/1", toIf: "eth0" },
      { from: "dmz_sw", to: "dmz_dns", label: "VLAN 5", fromIf: "Fa0/2", toIf: "eth0" },
      { from: "fw", to: "d1", label: "OSPF Area 0", fromIf: "port2", toIf: "Gi1/0/1" },
      { from: "fw", to: "d2", label: "Backup Uplink", fromIf: "port4", toIf: "Gi1/0/1" },
      { from: "d1", to: "d2", label: "Po1 LACP", fromIf: "Po1", toIf: "Po1" },
      { from: "d1", to: "swa", label: "Root Link", fromIf: "Gi1/0/2", toIf: "Gi0/1" },
      { from: "d2", to: "swb", label: "Uplink", fromIf: "Gi1/0/2", toIf: "Gi0/1" },
      { from: "d1", to: "swb", label: "Alt Path", fromIf: "Gi1/0/3", toIf: "Gi0/2" },
      { from: "d2", to: "swa", label: "Alt Path", fromIf: "Gi1/0/3", toIf: "Gi0/2" },
      { from: "swa", to: "eng", label: "V10", fromIf: "Fa0/1", toIf: "eth0" },
      { from: "swa", to: "sales", label: "V20", fromIf: "Fa0/5", toIf: "eth0" },
      { from: "swb", to: "nms", label: "V30/99", fromIf: "Fa0/9", toIf: "eth0" },
    ],
    devices: [
      {
        nodeId: "isp",
        name: "ISP-WAN",
        role: "Campus WAN Gateway",
        address: "203.0.113.1/30",
        iosConfig: `interface Gi0/0
 ip address 203.0.113.1 255.255.255.252`,
        showOutput: `ISP-WAN# ping 203.0.113.2 repeat 2
!! Success rate is 100 percent`,
      },
      {
        nodeId: "fw",
        name: "FGT-PERIM",
        role: "Campus Perimeter NGFW",
        address: "WAN .113.2 | DMZ 172.16.10.1",
        iosConfig: `config firewall policy
    edit 1
        set name "Campus_to_WAN"
        set srcintf "port2" "port4"
        set dstintf "port1"
        set action accept
        set nat enable
    next
end`,
        showOutput: `FGT-PERIM # get router info routing-table all
S* 0.0.0.0/0 [10/0] via 203.0.113.1, port1
C  172.16.10.0/24 is directly connected, port3`,
      },
      {
        nodeId: "dmz_sw",
        name: "DMZ-SW",
        role: "Dedicated DMZ Switch (VLAN 5)",
        address: "172.16.10.0/24",
        iosConfig: `vlan 5
 name DMZ_SERVERS
interface Gi0/1
 switchport mode access
 switchport access vlan 5`,
        showOutput: `DMZ-SW# show vlan id 5
5  DMZ_SERVERS  active  Gi0/1, Fa0/1, Fa0/2`,
      },
      {
        nodeId: "dmz_web",
        name: "DMZ Web Server",
        role: "Public HTTPS App",
        address: "172.16.10.10/24",
        iosConfig: `Host: DMZ-WEB (Port 443)
IP: 172.16.10.10/24 | GW: 172.16.10.1`,
        showOutput: `DMZ-WEB> ping 172.16.10.1 -n 2
Reply from 172.16.10.1: bytes=32 time<1ms TTL=64`,
      },
      {
        nodeId: "dmz_dns",
        name: "DNS / Mail Relay",
        role: "DMZ External Services",
        address: "172.16.10.20/24",
        iosConfig: `Host: DMZ-DNS (Port 53/25)
IP: 172.16.10.20/24 | GW: 172.16.10.1`,
        showOutput: `DMZ-DNS> ping 10.10.10.10 -n 2
Request timed out. (DMZ -> LAN Blocked)`,
      },
      {
        nodeId: "d1",
        name: "DIST-SW1 (Primary)",
        role: "HSRP Active + RSTP Root Primary",
        address: "V10/20/30/99 .2",
        iosConfig: `spanning-tree vlan 10,20,30,99 root primary
!
interface Vlan10
 ip address 10.10.10.2 255.255.255.0
 standby 10 ip 10.10.10.1
 standby 10 priority 120
 standby 10 preempt`,
        showOutput: `DIST-SW1# show spanning-tree vlan 10
  Root ID    Priority    24586
             This bridge is the root`,
      },
      {
        nodeId: "d2",
        name: "DIST-SW2 (Standby)",
        role: "HSRP Standby + RSTP Root Secondary",
        address: "V10/20/30/99 .3",
        iosConfig: `spanning-tree vlan 10,20,30,99 root secondary`,
        showOutput: `DIST-SW2# show standby brief
Vl10  10  100 P Standby  10.10.10.2  local  10.10.10.1`,
      },
      {
        nodeId: "swa",
        name: "BLDG-A-SW",
        role: "Building A Access Switch",
        address: "VLAN 10 & VLAN 20",
        iosConfig: `interface range Gi0/1 - 2
 switchport mode trunk
!
interface Fa0/1
 switchport access vlan 10
 spanning-tree portfast
 spanning-tree bpduguard enable`,
        showOutput: `BLDG-A-SW# show interfaces trunk
Gi0/1  on  802.1q  trunking  99
Gi0/2  on  802.1q  trunking  99`,
      },
      {
        nodeId: "swb",
        name: "BLDG-B-SW",
        role: "Building B Access Switch",
        address: "VLAN 30 & VLAN 99",
        iosConfig: `interface Fa0/9
 switchport access vlan 99
 switchport port-security mac-address sticky`,
        showOutput: `BLDG-B-SW# show port-security interface Fa0/9
Port Status : Secure-up | Violation : Restrict`,
      },
      {
        nodeId: "eng",
        name: "Eng PC",
        role: "Building A (VLAN 10)",
        address: "10.10.10.10/24",
        iosConfig: `Host: ENG-PC | VLAN 10 | GW 10.10.10.1`,
        showOutput: `ENG-PC> ping 10.10.99.10 -n 2
Reply from 10.10.99.10: bytes=32 time<1ms TTL=127`,
      },
      {
        nodeId: "sales",
        name: "Sales PC",
        role: "Building A (VLAN 20)",
        address: "10.10.20.10/24",
        iosConfig: `Host: SALES-PC | VLAN 20 | GW 10.10.20.1`,
        showOutput: `SALES-PC> ping 8.8.8.8 -n 2
Reply from 8.8.8.8: bytes=32 time=3ms TTL=125`,
      },
      {
        nodeId: "nms",
        name: "NMS / Staff Host",
        role: "Syslog + SNMP Server (VLAN 99)",
        address: "10.10.99.10/24",
        iosConfig: `Host: NMS-SYSLOG | VLAN 99 | SNMP/Syslog Target`,
        showOutput: `NMS-SYSLOG> netstat -an | find "514"
UDP  0.0.0.0:514  *:*  (Syslog Collector Active)`,
      },
    ],
  },
  {
    id: "hybrid-cloud-aws",
    code: "LAB-07",
    title: "Hybrid Cloud: On-Premises Data Center to AWS VPC VPN",
    shortTitle: "AWS Cloud VPN",
    stack: "Lab Simulation • FortiOS BGP/IPsec + AWS VPC",
    simulationScope: "Simulated hybrid-cloud design (Foundational FortiOS BGP/IPsec + AWS VGW architecture)",
    featured: true,
    defaultDeviceId: "fgt",
    diagramImage: "/hybrid-cloud-aws-vpn-topology.png",
    summary:
      "Hybrid cloud connectivity extending an on-premises enterprise network (10.10.0.0/16) into an AWS VPC (172.31.0.0/16) over redundant Site-to-Site IPsec VPN and eBGP route propagation.",
    highlights: [
      "Configured FortiGate Customer Gateway (AS 65010) peering via eBGP (169.254.21.0/30) across an IKEv2 IPsec tunnel with AWS Virtual Private Gateway (AS 64512).",
      "Advertised on-premises Data Center subnets from Core L3 switch (OSPF Area 0 -> BGP) into AWS VPC Route Tables.",
      "Segmented AWS VPC workloads into Private Subnet (172.31.10.0/24 EC2 App) and Public Subnet (172.31.1.0/24 ALB).",
      "Verified cross-cloud traffic reachability and Security Group isolation between on-premises DB and EC2 private instances.",
    ],
    troubleshootingTest:
      "Inspected eBGP neighbor prefix receipt between AS 65010 (FGT-ONPREM) and AS 64512 (AWS VGW) and verified propagated 10.10.0.0/16 routes in rtb-private.",
    verificationTakeaway:
      "Expected vs. Verified: Once IKEv2 tunnel vpn-aws comes up, eBGP exchanges 172.31.0.0/16 and 10.10.0.0/16 automatically so DC-CORE-L3 forwards EC2 traffic straight into the tunnel.",
    protocols: ["AWS VGW", "Site-to-Site IPsec", "eBGP AS 64512", "Hybrid Cloud"],
    viewBoxWidth: 600,
    viewBoxHeight: 550,
    nodes: [
      { id: "isp", label: "ISP-WAN", role: "Internet WAN", subnet: "203.0.113.1", x: 300, y: 40, kind: "isp" },
      { id: "fgt", label: "FGT-ONPREM", role: "CGW AS 65010", subnet: "port1 .113.2", x: 155, y: 166, kind: "firewall" },
      { id: "vgw", label: "AWS-VGW", role: "VGW AS 64512", subnet: "169.254.21.2", x: 445, y: 166, kind: "cloud" },
      { id: "dc_l3", label: "DC-CORE-L3", role: "On-Prem Core", subnet: "10.10.0.2", x: 155, y: 292, kind: "l3" },
      { id: "vpc_rt", label: "VPC-Router", role: "AWS 172.31/16", subnet: "Route Table", x: 445, y: 292, kind: "router" },
      { id: "dc_sw", label: "DC-ACC-SW", role: "On-Prem VLANs", subnet: "VLAN 10/20", x: 155, y: 412, kind: "switch" },
      { id: "on_app", label: "On-Prem DB", role: "VLAN 10", subnet: "10.10.10.10", x: 80, y: 516, kind: "server" },
      { id: "on_pc", label: "Corp Admin", role: "VLAN 20", subnet: "10.10.20.10", x: 225, y: 516, kind: "host" },
      { id: "ec2_priv", label: "EC2 App", role: "Private Sub", subnet: "172.31.10.10", x: 375, y: 516, kind: "server" },
      { id: "ec2_pub", label: "EC2 / ALB", role: "Public Sub", subnet: "172.31.1.10", x: 520, y: 516, kind: "server" },
    ],
    links: [
      { from: "isp", to: "fgt", label: "WAN", fromIf: "Gi0/0", toIf: "port1" },
      { from: "isp", to: "vgw", label: "AWS Endpoint", fromIf: "Gi0/1", toIf: "eth-wan" },
      { from: "fgt", to: "vgw", label: "IPsec + eBGP", fromIf: "vpn-aws", toIf: "vgw-tun1" },
      { from: "fgt", to: "dc_l3", label: "OSPF Area 0", fromIf: "port2", toIf: "Te1/0/1" },
      { from: "vgw", to: "vpc_rt", label: "Propagation", fromIf: "vgw-lan", toIf: "eni-vgw" },
      { from: "dc_l3", to: "dc_sw", label: "802.1Q Trunk", fromIf: "Gi1/0/1", toIf: "Gi0/1" },
      { from: "dc_sw", to: "on_app", label: "V10", fromIf: "Fa0/1", toIf: "eth0" },
      { from: "dc_sw", to: "on_pc", label: "V20", fromIf: "Fa0/5", toIf: "eth0" },
      { from: "vpc_rt", to: "ec2_priv", label: "Private .10/24", fromIf: "eni-priv", toIf: "eth0" },
      { from: "vpc_rt", to: "ec2_pub", label: "Public .1/24", fromIf: "eni-pub", toIf: "eth0" },
    ],
    devices: [
      {
        nodeId: "isp",
        name: "ISP-WAN",
        role: "Internet Transit",
        address: "203.0.113.1/30",
        iosConfig: `interface Gi0/0\n ip address 203.0.113.1 255.255.255.252`,
        showOutput: `ISP-WAN# show ip interface brief\nGi0/0  203.0.113.1  YES manual up  up`,
      },
      {
        nodeId: "fgt",
        name: "FGT-ONPREM",
        role: "FortiGate Customer Gateway",
        address: "TUN 169.254.21.1 | AS 65010",
        iosConfig: `config router bgp\n    set as 65010\n    config neighbor\n        edit "169.254.21.2"\n            set remote-as 64512\n        next\n    end\nend`,
        showOutput: `FGT-ONPREM # get router info bgp summary\nNeighbor       AS     MsgRcvd MsgSent State/PfxRcd\n169.254.21.2   64512      340     342            2`,
      },
      {
        nodeId: "vgw",
        name: "AWS-VGW",
        role: "AWS Virtual Private Gateway",
        address: "169.254.21.2 | AS 64512",
        iosConfig: `AWS VGW: bgp-asn=64512, tunnel=vpn-aws-01 (IKEv2)\nRoute Propagation: Enabled -> rtb-private`,
        showOutput: `aws ec2 describe-vpn-connections\nState: available | InsideCidr: 169.254.21.0/30 | BGP: UP`,
      },
      {
        nodeId: "dc_l3",
        name: "DC-CORE-L3",
        role: "On-Premises Core Switch",
        address: "10.10.0.2 | SVI V10/V20",
        iosConfig: `router ospf 1\n network 10.10.0.0 0.0.255.255 area 0`,
        showOutput: `DC-CORE-L3# show ip route bgp\nB  172.31.0.0/16 [20/0] via 10.10.0.1, Gi1/0/1`,
      },
      {
        nodeId: "vpc_rt",
        name: "VPC-Router",
        role: "AWS VPC Implicit Router",
        address: "172.31.0.0/16",
        iosConfig: `172.31.0.0/16 -> local | 10.10.0.0/16 -> vgw-0a1b2c | 0.0.0.0/0 -> igw`,
        showOutput: `rtb-private: 10.10.0.0/16 -> vgw-0a1b2c (propagated, active)`,
      },
      {
        nodeId: "dc_sw",
        name: "DC-ACC-SW",
        role: "On-Premises Access Switch",
        address: "VLAN 10 / VLAN 20",
        iosConfig: `interface Gi0/1\n switchport mode trunk\n switchport trunk allowed vlan 10,20`,
        showOutput: `DC-ACC-SW# show interfaces trunk\nGi0/1  on  802.1q  trunking  99`,
      },
      {
        nodeId: "on_app",
        name: "On-Prem DB",
        role: "Internal Database (VLAN 10)",
        address: "10.10.10.10/24",
        iosConfig: `Host: ONPREM-DB | IP: 10.10.10.10/24 | GW: 10.10.10.1`,
        showOutput: `ONPREM-DB> ping 172.31.10.10 -n 2\nReply from 172.31.10.10: time=14ms TTL=61`,
      },
      {
        nodeId: "on_pc",
        name: "Corp Admin",
        role: "Admin Workstation (VLAN 20)",
        address: "10.10.20.10/24",
        iosConfig: `Host: CORP-ADMIN | IP: 10.10.20.10/24`,
        showOutput: `CORP-ADMIN> ping 172.31.10.10 -n 2\nReply from 172.31.10.10: time=15ms TTL=61`,
      },
      {
        nodeId: "ec2_priv",
        name: "EC2 Private App",
        role: "AWS Private Subnet Instance",
        address: "172.31.10.10/24",
        iosConfig: `Security Group: Allow TCP 443, 5432 from 10.10.0.0/16`,
        showOutput: `ec2-app$ ping -c 2 10.10.10.10\n2 packets transmitted, 2 received, 0% loss`,
      },
      {
        nodeId: "ec2_pub",
        name: "EC2 Public / ALB",
        role: "AWS Public Web Tier",
        address: "172.31.1.10/24",
        iosConfig: `Public Subnet 172.31.1.0/24 | Default -> igw-0f9e8d`,
        showOutput: `alb-node$ curl -I http://172.31.10.10\nHTTP/1.1 200 OK`,
      },
    ],
  },
  {
    id: "campus-aaa-nac",
    code: "LAB-08",
    title: "Secure Campus Access: 802.1X AAA, L2 Security & NMS",
    shortTitle: "AAA / 802.1X",
    stack: "GNS3 Lab • Cisco IOS + RADIUS / TACACS+",
    simulationScope: "Simulated GNS3 access-security lab (IOS AAA / L2 Security + foundational FortiOS Syslog)",
    defaultDeviceId: "acc",
    diagramImage: "/campus-aaa-nac-security-topology.png",
    summary:
      "Campus access-layer hardening lab integrating IEEE 802.1X / MAB network access control (RADIUS), TACACS+ CLI authorization, DHCP Snooping + DAI, and centralized Syslog/SNMP logging.",
    highlights: [
      "Enabled IEEE 802.1X port-based authentication on ACC-SW1 backed by centralized RADIUS (UDP 1812/1813) on VLAN 99.",
      "Configured TACACS+ (TCP 49) device management authentication across CORE-L3 and ACC-SW1.",
      "Deployed DHCP Snooping, Dynamic ARP Inspection (DAI), and Switch Port Security to stop spoofing and rogue DHCP servers.",
      "Forwarded interface traps and security violation alerts via Syslog (UDP 514) and SNMP to the dedicated NMS host.",
    ],
    troubleshootingTest:
      "Verified Guest PC failing 802.1X falls into Quarantine VLAN 90 with corporate access blocked, while Corp Laptop triggers RADIUS Access-Accept and emits %DOT1X-5-SUCCESS Syslog logs.",
    verificationTakeaway:
      "Expected vs. Verified: Trust boundaries on uplink Gi0/1 protect DHCP/ARP binding tables while ACC-SW1 assigns dynamic VLANs per AAA response and logs events to 10.99.0.20.",
    protocols: ["802.1X / RADIUS", "TACACS+", "DHCP Snooping & DAI", "Syslog / SNMP"],
    viewBoxWidth: 600,
    viewBoxHeight: 550,
    nodes: [
      { id: "isp", label: "ISP-WAN", role: "Edge Uplink", subnet: "203.0.113.1", x: 185, y: 40, kind: "isp" },
      { id: "fw", label: "FGT-EDGE", role: "Edge NGFW", subnet: "10.0.0.1", x: 185, y: 162, kind: "firewall" },
      { id: "core", label: "CORE-L3", role: "SVI + TACACS", subnet: "10.0.0.2", x: 185, y: 290, kind: "l3" },
      { id: "mgmt_sw", label: "MGMT-SW", role: "Mgmt VLAN 99", subnet: "10.99.0.0/24", x: 370, y: 290, kind: "switch" },
      { id: "aaa", label: "AAA Server", role: "RADIUS / TACACS", subnet: "10.99.0.10", x: 525, y: 205, kind: "server" },
      { id: "nms", label: "SIEM / NMS", role: "Syslog + SNMP", subnet: "10.99.0.20", x: 525, y: 375, kind: "server" },
      { id: "acc", label: "ACC-SW1", role: "802.1X + DAI", subnet: "Snooping On", x: 185, y: 416, kind: "switch" },
      { id: "lap", label: "Corp Laptop", role: "802.1X EAP", subnet: "10.10.10.10", x: 80, y: 520, kind: "host" },
      { id: "staff", label: "Staff PC", role: "MAB V20", subnet: "10.10.20.10", x: 220, y: 520, kind: "host" },
      { id: "guest", label: "Guest PC", role: "Quarantine V90", subnet: "10.90.0.10", x: 370, y: 520, kind: "host" },
    ],
    links: [
      { from: "isp", to: "fw", label: "WAN", fromIf: "Gi0/0", toIf: "port1" },
      { from: "fw", to: "core", label: "10.0.0.0/30", fromIf: "port2", toIf: "Gi1/0/1" },
      { from: "core", to: "mgmt_sw", label: "VLAN 99", fromIf: "Gi1/0/2", toIf: "Gi0/1" },
      { from: "mgmt_sw", to: "aaa", label: "RADIUS/TACACS", fromIf: "Fa0/1", toIf: "eth0" },
      { from: "mgmt_sw", to: "nms", label: "Syslog/SNMP", fromIf: "Fa0/2", toIf: "eth0" },
      { from: "core", to: "acc", label: "802.1Q Trunk", fromIf: "Gi1/0/3", toIf: "Gi0/1" },
      { from: "acc", to: "lap", label: "V10", fromIf: "Fa0/1", toIf: "eth0" },
      { from: "acc", to: "staff", label: "V20", fromIf: "Fa0/5", toIf: "eth0" },
      { from: "acc", to: "guest", label: "V90", fromIf: "Fa0/9", toIf: "eth0" },
    ],
    devices: [
      {
        nodeId: "isp",
        name: "ISP-WAN",
        role: "Internet Edge",
        address: "203.0.113.1/30",
        iosConfig: `interface Gi0/0\n ip address 203.0.113.1 255.255.255.252`,
        showOutput: `ISP-WAN# ping 203.0.113.2\n!!!!! Success rate is 100 percent`,
      },
      {
        nodeId: "fw",
        name: "FGT-EDGE",
        role: "Perimeter Firewall",
        address: "port1 .113.2 | port2 10.0.0.1",
        iosConfig: `config log syslogd setting\n set status enable\n set server "10.99.0.20"\nend`,
        showOutput: `FGT-EDGE # get log syslogd setting\nstatus: enable | server: 10.99.0.20`,
      },
      {
        nodeId: "core",
        name: "CORE-L3",
        role: "Core Switch (TACACS + Syslog)",
        address: "V10/20/99 .1",
        iosConfig: `aaa new-model\naaa authentication login default group tacacs+ local\ntacacs server ISE\n address ipv4 10.99.0.10\nlogging host 10.99.0.20`,
        showOutput: `CORE-L3# show tacacs\nServer status: Alive | Opens: 14 | Closes: 14`,
      },
      {
        nodeId: "mgmt_sw",
        name: "MGMT-SW",
        role: "Management Plane Switch",
        address: "VLAN 99",
        iosConfig: `interface range Fa0/1 - 2\n switchport access vlan 99`,
        showOutput: `MGMT-SW# show vlan id 99\n99  MGMT_SEC  active  Gi0/1, Fa0/1, Fa0/2`,
      },
      {
        nodeId: "aaa",
        name: "AAA Server",
        role: "ISE / FreeRADIUS + TACACS+",
        address: "10.99.0.10/24",
        iosConfig: `Policy 1: EAP-TLS Corp -> Permit VLAN 10\nPolicy 2: Unknown MAC -> Quarantine VLAN 90`,
        showOutput: `radiusd: Access-Accept for Corp-Laptop (Tunnel-Pvt-Group-ID=10)`,
      },
      {
        nodeId: "nms",
        name: "SIEM / NMS",
        role: "Syslog + SNMP Collector",
        address: "10.99.0.20/24",
        iosConfig: `Syslog UDP 514 + SNMPv2c Trap Receiver`,
        showOutput: `nms-log: %DOT1X-5-SUCCESS: Authentication successful for Fa0/1`,
      },
      {
        nodeId: "acc",
        name: "ACC-SW1",
        role: "802.1X + DHCP Snooping + DAI",
        address: "Access Security Enabled",
        iosConfig: `ip dhcp snooping\nip dhcp snooping vlan 10,20\nip arp inspection vlan 10,20\ninterface Gi0/1\n ip dhcp snooping trust\n ip arp inspection trust\ninterface Fa0/1\n authentication port-control auto\n dot1x pae authenticator`,
        showOutput: `ACC-SW1# show authentication sessions\nInterface  MAC Address     Method  Domain  Status\nFa0/1      0050.56ab.1101  dot1x   DATA    Authz Success`,
      },
      {
        nodeId: "lap",
        name: "Corp Laptop",
        role: "802.1X Authenticated Client",
        address: "10.10.10.10/24",
        iosConfig: `Supplicant: 802.1X EAP-TLS Enabled`,
        showOutput: `802.1X Status: Authenticated (VLAN 10 Assigned)`,
      },
      {
        nodeId: "staff",
        name: "Staff PC",
        role: "MAB Authenticated Endpoint",
        address: "10.10.20.10/24",
        iosConfig: `MAC Authentication Bypass -> VLAN 20`,
        showOutput: `ping 10.99.0.10 -> Blocked by ACL (Isolated Mgmt)`,
      },
      {
        nodeId: "guest",
        name: "Guest PC",
        role: "Quarantine VLAN 90",
        address: "10.90.0.10/24",
        iosConfig: `Unauthenticated fallback VLAN 90`,
        showOutput: `ping 10.10.10.10 -> Request timed out (Quarantine)`,
      },
    ],
  },
  {
    id: "hub-and-spoke-wan",
    code: "LAB-09",
    title: "Multi-Branch Hub-and-Spoke WAN & Central Hub Firewall",
    shortTitle: "Hub & Spoke",
    stack: "GNS3 Lab • Cisco IOS BGP + FortiOS Hub",
    simulationScope: "Simulated GNS3 multi-branch WAN lab (Foundational FortiOS central firewall inspection)",
    defaultDeviceId: "hq_fw",
    diagramImage: "/multi-branch-hub-spoke-topology.png",
    summary:
      "Multi-branch enterprise WAN connecting Headquarters Hub (AS 65000) and two remote branch offices (Sales AS 65100 & Ops AS 65200) through an MPLS/WAN core with centralized hub firewall inspection.",
    highlights: [
      "Engineered Hub-and-Spoke routing across WAN Core Cloud (100.64.0.0/16) with central HQ hub aggregation (HQ-HUB-RTR).",
      "Routed Spoke-to-Spoke traffic (Branch-A <-> Branch-B) through HQ FortiGate hub (FGT-HQ-HUB) for centralized policy control.",
      "Configured dedicated branch switching (BR-A-SW VLAN 30, BR-B-SW VLAN 40) with Switch Port Security and local DHCP.",
      "Verified spoke overlays, BGP prefix advertisements, and end-to-end reachability to HQ Central ERP.",
    ],
    troubleshootingTest:
      "Verified spoke-to-spoke traceroutes from Branch-A (10.20.10.10) to Branch-B (10.30.10.10) transit HQ hub hop 10.10.0.2 and match FGT-HQ-HUB session policy IDs.",
    verificationTakeaway:
      "Expected vs. Verified: Both Branch spokes peer strictly with HQ AS 65000 over WAN Core rather than full-mesh, forcing inter-branch flows through centralized hub firewall inspection.",
    protocols: ["Hub-and-Spoke WAN", "Central Hub NGFW", "eBGP Spokes", "Multi-Branch"],
    viewBoxWidth: 600,
    viewBoxHeight: 550,
    nodes: [
      { id: "wan", label: "WAN-CORE", role: "MPLS Cloud", subnet: "100.64.0.0/16", x: 300, y: 38, kind: "cloud" },
      { id: "hq_fw", label: "FGT-HQ-HUB", role: "Central Hub FW", subnet: "port1 .0.2", x: 300, y: 158, kind: "firewall" },
      { id: "bra_rtr", label: "BR-A-RTR", role: "Spoke A 65100", subnet: "10.20.0.1", x: 100, y: 282, kind: "router" },
      { id: "hq_rtr", label: "HQ-HUB-RTR", role: "Hub AS 65000", subnet: "10.10.0.2", x: 300, y: 282, kind: "router" },
      { id: "brb_rtr", label: "BR-B-RTR", role: "Spoke B 65200", subnet: "10.30.0.1", x: 500, y: 282, kind: "router" },
      { id: "bra_sw", label: "BR-A-SW", role: "VLAN 30", subnet: "Port-Security", x: 100, y: 406, kind: "switch" },
      { id: "hq_sw", label: "HQ-DC-SW", role: "Hub DC V10/20", subnet: "802.1Q Trunk", x: 300, y: 406, kind: "switch" },
      { id: "brb_sw", label: "BR-B-SW", role: "VLAN 40", subnet: "Port-Security", x: 500, y: 406, kind: "switch" },
      { id: "bra_pc", label: "Branch-A PC", role: "Sales V30", subnet: "10.20.10.10", x: 100, y: 514, kind: "host" },
      { id: "hq_srv", label: "HQ ERP", role: "Hub DC V10", subnet: "10.10.10.10", x: 245, y: 514, kind: "server" },
      { id: "hq_pc", label: "HQ Admin", role: "Hub Mgmt V20", subnet: "10.10.20.10", x: 365, y: 514, kind: "host" },
      { id: "brb_pc", label: "Branch-B PC", role: "Ops V40", subnet: "10.30.10.10", x: 500, y: 514, kind: "host" },
    ],
    links: [
      { from: "wan", to: "hq_fw", label: "Hub 100.64.0/30", fromIf: "Gi0/0", toIf: "port1" },
      { from: "wan", to: "bra_rtr", label: "Spoke-A WAN", fromIf: "Gi0/1", toIf: "Gi0/0" },
      { from: "wan", to: "brb_rtr", label: "Spoke-B WAN", fromIf: "Gi0/2", toIf: "Gi0/0" },
      { from: "hq_fw", to: "hq_rtr", label: "OSPF", fromIf: "port2", toIf: "Gi0/0" },
      { from: "hq_rtr", to: "bra_rtr", label: "Overlay-A", fromIf: "tun1", toIf: "tun0" },
      { from: "hq_rtr", to: "brb_rtr", label: "Overlay-B", fromIf: "tun2", toIf: "tun0" },
      { from: "hq_rtr", to: "hq_sw", label: "Trunk", fromIf: "Gi0/1", toIf: "Gi0/1" },
      { from: "bra_rtr", to: "bra_sw", label: "V30 Trunk", fromIf: "Gi0/1", toIf: "Gi0/1" },
      { from: "brb_rtr", to: "brb_sw", label: "V40 Trunk", fromIf: "Gi0/1", toIf: "Gi0/1" },
      { from: "bra_sw", to: "bra_pc", label: "V30", fromIf: "Fa0/1", toIf: "eth0" },
      { from: "hq_sw", to: "hq_srv", label: "V10", fromIf: "Fa0/1", toIf: "eth0" },
      { from: "hq_sw", to: "hq_pc", label: "V20", fromIf: "Fa0/5", toIf: "eth0" },
      { from: "brb_sw", to: "brb_pc", label: "V40", fromIf: "Fa0/1", toIf: "eth0" },
    ],
    devices: [
      {
        nodeId: "wan",
        name: "WAN-CORE",
        role: "MPLS / Provider Core",
        address: "100.64.0.0/16",
        iosConfig: `interface Gi0/0\n ip address 100.64.0.1 255.255.255.252\ninterface Gi0/1\n ip address 100.64.1.1 255.255.255.252\ninterface Gi0/2\n ip address 100.64.2.1 255.255.255.252`,
        showOutput: `WAN-CORE# show ip interface brief\nGi0/0  100.64.0.1 up/up | Gi0/1  100.64.1.1 up/up | Gi0/2  100.64.2.1 up/up`,
      },
      {
        nodeId: "hq_fw",
        name: "FGT-HQ-HUB",
        role: "Central Hub Firewall",
        address: "port1 100.64.0.2 | port2 10.10.0.1",
        iosConfig: `config firewall policy\n    edit 1\n        set name "Spokes_to_HQ_ERP"\n        set srcintf "port2"\n        set dstintf "port2"\n        set action accept\n    next\nend`,
        showOutput: `FGT-HQ-HUB # diagnose sys session list\npolicy_id=1 proto=6 10.20.10.10->10.10.10.10:443`,
      },
      {
        nodeId: "hq_rtr",
        name: "HQ-HUB-RTR",
        role: "Hub Aggregate Router (AS 65000)",
        address: "10.10.0.2",
        iosConfig: `router bgp 65000\n neighbor 100.64.1.2 remote-as 65100\n neighbor 100.64.2.2 remote-as 65200\n network 10.10.0.0 mask 255.255.0.0`,
        showOutput: `HQ-HUB-RTR# show ip bgp summary\n100.64.1.2  4 65100  1  up | 100.64.2.2  4 65200  1  up`,
      },
      {
        nodeId: "bra_rtr",
        name: "BR-A-RTR",
        role: "Branch A Spoke (AS 65100)",
        address: "10.20.0.1",
        iosConfig: `router bgp 65100\n neighbor 100.64.0.2 remote-as 65000\n network 10.20.10.0 mask 255.255.255.0`,
        showOutput: `BR-A-RTR# show ip route bgp\nB  10.10.0.0/16 [20/0] via 100.64.0.2\nB  10.30.10.0/24 [20/0] via 100.64.0.2`,
      },
      {
        nodeId: "brb_rtr",
        name: "BR-B-RTR",
        role: "Branch B Spoke (AS 65200)",
        address: "10.30.0.1",
        iosConfig: `router bgp 65200\n neighbor 100.64.0.2 remote-as 65000\n network 10.30.10.0 mask 255.255.255.0`,
        showOutput: `BR-B-RTR# show ip route bgp\nB  10.10.0.0/16 [20/0] via 100.64.0.2\nB  10.20.10.0/24 [20/0] via 100.64.0.2`,
      },
      {
        nodeId: "bra_sw",
        name: "BR-A-SW",
        role: "Branch A Switch",
        address: "VLAN 30",
        iosConfig: `interface Fa0/1\n switchport access vlan 30\n switchport port-security`,
        showOutput: `BR-A-SW# show vlan id 30\n30  SALES  active  Fa0/1`,
      },
      {
        nodeId: "hq_sw",
        name: "HQ-DC-SW",
        role: "HQ Data Center Switch",
        address: "VLAN 10 / 20",
        iosConfig: `interface Gi0/1\n switchport mode trunk`,
        showOutput: `HQ-DC-SW# show vlan brief\n10 HQ_ERP | 20 HQ_MGMT`,
      },
      {
        nodeId: "brb_sw",
        name: "BR-B-SW",
        role: "Branch B Switch",
        address: "VLAN 40",
        iosConfig: `interface Fa0/1\n switchport access vlan 40\n switchport port-security`,
        showOutput: `BR-B-SW# show vlan id 40\n40  WAREHOUSE  active  Fa0/1`,
      },
      {
        nodeId: "bra_pc",
        name: "Branch-A PC",
        role: "Sales Workstation",
        address: "10.20.10.10/24",
        iosConfig: `IP: 10.20.10.10/24 | GW: 10.20.10.1`,
        showOutput: `BR-A-PC> tracert 10.30.10.10\n  1  10.20.10.1 (BR-A)\n  2  10.10.0.2 (HQ-HUB Inspection)\n  3  10.30.10.10 (BR-B)`,
      },
      {
        nodeId: "hq_srv",
        name: "HQ Central ERP",
        role: "Hub Data Center Server",
        address: "10.10.10.10/24",
        iosConfig: `IP: 10.10.10.10/24 | GW: 10.10.10.1`,
        showOutput: `HQ-ERP> ping 10.20.10.10 -n 2 -> 0% loss`,
      },
      {
        nodeId: "hq_pc",
        name: "HQ NetOps Admin",
        role: "Hub Management Console",
        address: "10.10.20.10/24",
        iosConfig: `IP: 10.10.20.10/24 | GW: 10.10.20.1`,
        showOutput: `HQ-ADMIN> ping 10.30.10.10 -n 2 -> 0% loss`,
      },
      {
        nodeId: "brb_pc",
        name: "Branch-B PC",
        role: "Warehouse Terminal",
        address: "10.30.10.10/24",
        iosConfig: `IP: 10.30.10.10/24 | GW: 10.30.10.1`,
        showOutput: `BR-B-PC> ping 10.10.10.10 -n 2 -> 0% loss`,
      },
    ],
  },
];
