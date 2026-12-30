import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bruģēšanas cenas 2026 un kalkulators Latvijā | BruģēšanasCena.lv",
    template: "%s | BruģēšanasCena.lv",
  },
  description: SITE_TAGLINE,
  applicationName: SITE_NAME,
  alternates: { canonical: `${SITE_URL}/` },
  icons: { icon: "/favicon.svg" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="lv" className={`${fraunces.variable} ${sourceSans.variable}`}>
      <head>
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="/og.jpg" />
      </head>
      <body>
        <a className="skip" href="#saturs">
          Pāriet uz saturu
        </a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: `${SITE_URL}/`,
            inLanguage: "lv",
            description: SITE_TAGLINE,
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: SITE_NAME,
            url: `${SITE_URL}/`,
            logo: `${SITE_URL}/favicon.svg`,
            description:
              "Neatkarīgs bruģēšanas cenu kalkulators un bezmaksas tāmes pieprasījumu portāls Latvijā. Portāls nav būvuzņēmums un neveic bruģēšanas darbus.",
            areaServed: { "@type": "Country", name: "Latvija" },
            founder: { "@type": "Person", name: "Žanis Peiners" },
          }}
        />
        <Header />
        <main id="saturs">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
