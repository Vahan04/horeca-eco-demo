import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/lib/providers";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "HoReCa Eco — Էկո փաթեթավորում բիզնեսի համար",
  description:
    "Սննդի փաթեթավորում, բրենդավորված բաժակներ և կրաֆտ տոպրակներ ռեստորանների, սրճարանների և հյուրանոցների համար Հայաստանում։",
  keywords: ["food packaging Armenia", "paper cups Yerevan", "kraft bags", "HoReCa Eco", "փաթեթավորում", "упаковка Ереван"],
  openGraph: {
    title: "HoReCa Eco — Packaging That Represents Your Brand",
    description: "Professional food packaging for restaurants, cafés and hotels across Armenia.",
    type: "website",
    locale: "hy_AM",
    alternateLocale: ["ru_RU", "en_US"],
  },
};

export const viewport: Viewport = { themeColor: "#1E4A2B", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: "Food packaging supplier for restaurants, cafés and hotels in Armenia.",
  telephone: site.phones.map((p) => p.tel),
  address: { "@type": "PostalAddress", addressLocality: "Yerevan", addressCountry: "AM" },
  sameAs: [site.instagram.url],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hy">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Noto+Sans+Armenian:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
