import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "opsz"],
});

const SITE_URL = "https://ostrom.quebec";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ostrom — Accompagner les OBNL communautaires du Québec",
    template: "%s · Ostrom",
  },
  description:
    "Coopérative de solidarité qui accompagne les OBNL communautaires québécois dans leurs transitions : coaching, gouvernance, intérim de direction et supervision de gestion.",
  openGraph: {
    title: "Ostrom — Accompagner les OBNL communautaires du Québec",
    description:
      "Une coopérative de solidarité pour soutenir les OBNL dans leurs transitions.",
    url: SITE_URL,
    siteName: "Ostrom",
    locale: "fr_CA",
    type: "website",
  },
  alternates: { canonical: SITE_URL },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Ostrom",
  description:
    "Coopérative de solidarité accompagnant les OBNL communautaires du Québec dans leurs transitions.",
  url: SITE_URL,
  founder: { "@type": "Person", name: "Sébastien Bélisle" },
  areaServed: { "@type": "AdministrativeArea", name: "Québec" },
  email: "sbelisle@cjeao.qc.ca",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr-CA"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
