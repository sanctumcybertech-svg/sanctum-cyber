import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { siteConfig } from "@/content/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Sanctum Cyber | Blue Team & SOC Analyst Cybersecurity Training",
    template: "%s | Sanctum Cyber",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Sanctum Cyber",
    "Cybersecurity Training",
    "SOC Analyst Training",
    "Blue Team Training",
    "SOC Analyst Course",
    "Microsoft Sentinel Training",
    "Cybersecurity Training for Freshers",
    "Threat Hunting Training",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "Sanctum Cyber | Blue Team & SOC Analyst Training",
    description: siteConfig.description,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanctum Cyber | Blue Team & SOC Analyst Training",
    description: siteConfig.description,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#071426",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable} antialiased`}>
      <body className="min-h-screen bg-navy-950 font-sans text-silver">{children}</body>
    </html>
  );
}
