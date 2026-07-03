import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { BandeauNav } from "@/widgets/BandeauNav";
import { PiedDePage } from "@/widgets/PiedDePage";
import { BandeauConsentement } from "@/widgets/BandeauConsentement";
import { siteConfig } from "@/services/config";

const ibm = IBM_Plex_Sans({ variable: "--font-ibm", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const ibmMono = IBM_Plex_Mono({ variable: "--font-mono-ibm", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Comparateur de plateformes`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "comparateur plateformes France 2026",
    "meilleures plateformes agréées ANJ",
    "offre de bienvenue plateforme France",
    "plateformes régulées ANJ",
    "guide plateformes légales",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Comparateur de plateformes`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Comparateur de plateformes`,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
  category: "reference",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${ibm.variable} ${ibmMono.variable}`}>
      <body className="flex min-h-screen flex-col overflow-x-clip">
        <BandeauNav />
        <main className="min-w-0 flex-1">{children}</main>
        <PiedDePage />
        <BandeauConsentement />
      </body>
    </html>
  );
}
