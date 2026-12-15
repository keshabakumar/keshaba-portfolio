import type { Metadata } from "next";
import { Geist_Mono, Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
      className={`${montserrat.variable} ${openSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[#7364f7]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
