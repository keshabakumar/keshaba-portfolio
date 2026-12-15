import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Keshaba Kumar Maharana | Network Infrastructure & Security Portfolio",
  description:
    "2026 B.Tech ECE graduate and Network Security Engineer Intern trained in CCNA and CCNP Enterprise Routing & Switching. Portfolio featuring Cisco IOS lab topologies, internship diagnostics, and resume.",
  keywords: [
    "Keshaba Kumar Maharana",
    "Network Engineer Portfolio",
    "Network Security",
    "CCNA",
    "CCNP Routing and Switching",
    "OSPF",
    "EIGRP",
    "HSRP",
    "EtherChannel",
    "Cisco IOS",
  ],
  openGraph: {
    title: "Keshaba Kumar Maharana | Network Infrastructure & Security",
    description:
      "B.Tech ECE (2026) graduate trained in CCNA & CCNP R&S with hands-on Cisco IOS routing, switching, redundancy labs, and Ollasoftware internship experience.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)] selection:bg-[#0369a1]/15 selection:text-[#0369a1]">
        {children}
      </body>
    </html>
  );
}
