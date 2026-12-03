import type { Metadata } from "next";
import { whatsapp, whatsappHref } from "../bouwservice-content";

export const metadata: Metadata = {
  title: "Contact | S. Vermeulen Bouwservice",
  description:
    "Bespreek je verbouwing of timmerklus in Heinenoord, Zuid-Holland en omgeving. Stuur foto's en maten via WhatsApp.",
};

export default function ContactPage() {
  return (
    <main className="container py-16 md:py-24">
      <h1 className="mb-4 text-4xl font-bold md:text-6xl">Contact</h1>
      <p className="mb-10 max-w-3xl text-lg text-[#b8cdf0]">
        Heb je een klus in gedachten? Ik werk vanuit Heinenoord in Zuid-Holland en
        omgeving. Stuur me een bericht, dan bespreken we je wensen.
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-[#1a3c73] bg-[#0a1c38] p-8">
          <h2 className="mb-4 text-2xl font-bold">Stuur je klus via WhatsApp</h2>
          <p className="mb-5 text-[#b8cdf0]">
            Stuur een korte uitleg, foto&apos;s, de maten en de plaats waar het werk moet
            gebeuren.
          </p>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-lg bg-[#15803d] px-6 py-3 font-semibold text-white transition hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Open WhatsApp
          </a>
          <p className="mt-4 text-sm text-[#8fb1e3]">
            Directe link:{" "}
            <a href={whatsappHref} className="underline underline-offset-2">
              {whatsappHref}
            </a>
          </p>
        </section>
        <section className="rounded-xl border border-[#1a3c73] bg-[#0a1c38] p-8">
          <h2 className="mb-4 text-2xl font-bold">Mijn gegevens</h2>
          <dl className="space-y-4 text-[#b8cdf0]">
            <div>
              <dt className="text-sm text-[#8fb1e3]">Telefoon / WhatsApp</dt>
              <dd>
                <a href="tel:+31612812600" className="underline underline-offset-2">
                  06-12812600
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-[#8fb1e3]">E-mail</dt>
              <dd>
                <a
                  href="mailto:info@vermeulenbouwservice.nl"
                  className="break-all underline underline-offset-2"
                >
                  info@vermeulenbouwservice.nl
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-[#8fb1e3]">Vestigingsplaats</dt>
              <dd>Heinenoord</dd>
            </div>
            <div>
              <dt className="text-sm text-[#8fb1e3]">Werkgebied</dt>
              <dd>Zuid-Holland en omgeving</dd>
            </div>
            <div>
              <dt className="text-sm text-[#8fb1e3]">KvK</dt>
              <dd>94927898</dd>
            </div>
            <div>
              <dt className="text-sm text-[#8fb1e3]">BTW</dt>
              <dd>NL005118783B12</dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  );
}
