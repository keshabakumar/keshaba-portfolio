# Keshaba Kumar Maharana — Network Infrastructure & Security Portfolio

Clean, responsive Next.js App Router portfolio tailored for **Keshaba Kumar Maharana** (B.Tech ECE 2026), aligned strictly with his Fresher Networking Resume.

## Highlights

- **Interactive Network Lab Inspector:** Inspect topology schematics, running Cisco IOS / FortiOS configurations, and verification outputs across 6 real-world enterprise architectures (Full Edge Switching + OSPF + FortiGate, Multi-Area OSPF & EIGRP, HSRP & LACP EtherChannel, Dual-ISP BGP + HA Firewalls, HQ–Branch Site-to-Site IPsec VPN, and 3-Tier Collapsed-Core Campus + Multi-Server DMZ).
- **Standalone Topology Diagrams:**
  - [enterprise-campus-topology.png](./public/enterprise-campus-topology.png)
  - [dual-isp-ha-edge-topology.png](./public/dual-isp-ha-edge-topology.png)
  - [hq-branch-ipsec-vpn-topology.png](./public/hq-branch-ipsec-vpn-topology.png)
  - [three-tier-campus-dmz-topology.png](./public/three-tier-campus-dmz-topology.png)

![Enterprise Campus Network Topology](./public/enterprise-campus-topology.png)
- **Training & Certification Track:** Reflects current training status (`CCNA (200-301) — Trained`, `CCNP (Routing & Switching) — Trained`, `Fortinet NSE 4 – FortiOS Administrator — Foundational`).
- **Internship & Competencies:** Details the 3-month Network Security Engineer Internship at Ollasoftware (Victor Chasex Pvt. Ltd.) alongside protocol competencies and education (`CGPA: 7.8 / 10`).
- **Direct Resume Download:** Serves the official fresher resume PDF at `/Keshaba_Kumar_Maharana_Resume.pdf`.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Quality Checks

```bash
npm run lint
npm run build
```

## Push Codebase to GitHub

1. Create a new empty repository on GitHub (for example, `keshaba-network-portfolio`).
2. Inside the `keshaba-portfolio` directory, link your remote and push `main`:

```bash
git remote add origin https://github.com/<your-github-username>/keshaba-network-portfolio.git
git push -u origin main
```

## Deploy to Vercel

### Option A: GitHub Integration (Recommended)
1. Push this directory to your GitHub repository.
2. Open [vercel.com/new](https://vercel.com/new), import your GitHub repository, keep the default Next.js framework preset, and click **Deploy**.

### Option B: Vercel CLI
```bash
npx vercel
# After verifying preview:
npx vercel --prod
```
