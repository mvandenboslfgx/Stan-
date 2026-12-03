import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "./components/site-header";
import { whatsapp } from "./bouwservice-content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vermeulenbouwservice.nl"),
  title: {
    default: "Verbouwingen en timmerwerk op maat | S. Vermeulen Bouwservice",
    template: "%s | S. Vermeulen Bouwservice",
  },
  description:
    "Ik verzorg verbouwingen, timmerwerk, Douglas overkappingen, schuttingen, vlonders en vloeren vanuit Heinenoord in Zuid-Holland en omgeving.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Verbouwingen en timmerwerk op maat | S. Vermeulen Bouwservice",
    description:
      "Van renovatie tot Douglas overkapping. Ik werk vanuit Heinenoord in Zuid-Holland en omgeving.",
    locale: "nl_NL",
    type: "website",
    url: "https://vermeulenbouwservice.nl",
    images: [
      {
        url: "/projects/klant-2026/overkapping-aan-woning.webp",
        alt: "Houten overkapping in aanbouw",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "S. Vermeulen Bouwservice",
  url: "https://vermeulenbouwservice.nl",
  telephone: "+31612812600",
  email: "info@vermeulenbouwservice.nl",
  image: "https://vermeulenbouwservice.nl/logo.png",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Heinenoord",
    addressRegion: "Zuid-Holland",
    addressCountry: "NL",
  },
  areaServed: ["Heinenoord", "Zuid-Holland"],
  sameAs: ["https://wa.me/31612812600"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl">
      <body className="bg-[#030b1a] text-[#dce8fb] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-black"
        >
          Ga naar inhoud
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <div id="main-content">{children}</div>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Stuur een WhatsApp-bericht naar 06-12812600"
          className="fixed bottom-4 right-4 z-50 rounded-full bg-[#15803d] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-5 sm:right-5"
        >
          WhatsApp
        </a>
        <footer className="border-t border-[#1a3c73] bg-[#06142b]">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 py-10 text-center text-sm text-[#b8cdf0]">
            <Image
              src="/logo.png"
              alt="S. Vermeulen Bouwservice logo"
              width={84}
              height={84}
              className="h-20 w-20 rounded object-cover"
            />
            <p className="font-medium text-[#dce8fb]">S. Vermeulen Bouwservice</p>
            <p>Heinenoord · Zuid-Holland en omgeving</p>
            <p>KvK 94927898 · BTW NL005118783B12</p>
            <p>
              WhatsApp:{" "}
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition hover:text-[#dce8fb]"
              >
                06-12812600
              </a>
            </p>
            <Link
              href="/legal/terms"
              className="underline underline-offset-2 transition hover:text-[#dce8fb]"
            >
              Algemene voorwaarden
            </Link>
            <Link
              href="/legal/privacy"
              className="underline underline-offset-2 transition hover:text-[#dce8fb]"
            >
              Privacyverklaring
            </Link>
            <Link
              href="/legal/disclaimer"
              className="underline underline-offset-2 transition hover:text-[#dce8fb]"
            >
              Disclaimer
            </Link>
            <p>
              Bouwmerk door{" "}
              <a
                href="https://vdbdigital.nl"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition hover:text-[#dce8fb]"
              >
                VDB Digital
              </a>
            </p>
            <p>{new Date().getFullYear()}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
