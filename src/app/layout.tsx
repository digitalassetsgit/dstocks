import type { Metadata, Viewport } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import { meta } from "@/content/site";
import "./globals.css";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", weight: ["400", "500", "600", "700"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jb-mono", weight: ["400", "500", "600"] });

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DStocks",
  url: "https://stocks.rwa.win",
  logo: "https://stocks.rwa.win/brand/dstocks-logo.png",
};

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  applicationName: "DStocks",
  metadataBase: new URL("https://stocks.rwa.win"),
  openGraph: { type: "website", url: "/", siteName: "DStocks", title: meta.title, description: meta.description },
  twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0B2A5B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
