import type { Metadata } from "next";
// Fonts are self-hosted from npm (no runtime or build-time call to Google Fonts).
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/bricolage-grotesque/index.css";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://arcod.net";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "ARCOD — NGO in Rayakottai, Krishnagiri | Rural Community Development since 1988", template: "%s · ARCOD" },
  description:
    "ARCOD (Association for Rural Community Development) is a non-profit NGO in Rayakottai, Krishnagiri, Tamil Nadu. Since 1988 we have worked with farmers, women, children and marginalised families in education, sustainable agriculture, health and livelihoods.",
  applicationName: "ARCOD",
  keywords: ["ARCOD", "NGO Krishnagiri", "NGO Rayakottai", "NGO Tamil Nadu", "rural development", "donate NGO Tamil Nadu", "80G donation", "CSR partner Tamil Nadu", "Association for Rural Community Development"],
  openGraph: { type: "website", siteName: "ARCOD", locale: "en_IN", images: [{ url: "/images/og-arcod.jpg", width: 1200, height: 630, alt: "ARCOD campus, Rayakottai" }] },
  twitter: { card: "summary_large_image", images: ["/images/og-arcod.jpg"] },
  formatDetection: { telephone: false },
  icons: { icon: "/images/logo-tree.jpg", apple: "/images/logo-tree.jpg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
