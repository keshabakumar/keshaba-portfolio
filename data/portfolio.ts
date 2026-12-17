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
  kind: "isp" | "firewall" | "router" | "switch" | "server" | "host";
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
  summary: string;
  highlights: string[];
  protocols: string[];
  viewBoxHeight?: number;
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
    stack: "GNS3 • Cisco IOS • FortiOS",
    summary:
      "Built a top-down enterprise campus topology from the ISP WAN perimeter down to segmented end-user VLANs, combining Layer 2 switching, OSPF Area 0 routing, and foundational FortiGate edge policies.",
    highlights: [
      "Segmented bottom-tier endpoints across VLAN 10 (Admin), VLAN 20 (Staff), and VLAN 30 (Guest) over 802.1Q trunks with RSTP and sticky Port Security.",
      "Configured Router-on-a-Stick Inter-VLAN gateways and OSPF Area 0 peering across the 10.10.10.0/30 core-to-firewall link.",
      "Implemented FortiGate edge zones (WAN, LAN, DMZ) with basic LAN-to-WAN Source NAT (PAT) and isolated DMZ web access.",
      "Applied Extended ACLs to isolate Guest traffic from Admin and verified end-to-end reachability via OSPF and FortiOS session tables.",
    ],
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
];
