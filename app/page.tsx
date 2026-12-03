import Link from "next/link";
import Image from "next/image";
import { projects, services, whatsapp } from "./bouwservice-content";

export default function Home() {
  return (
    <main>
      <section className="relative isolate min-h-[70vh] overflow-hidden py-24 md:min-h-[78vh] md:py-36">
        <Image
          src={projects[0].image}
          alt={projects[0].alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center animate-fade-up"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030b1a]/95 via-[#030b1a]/78 to-[#030b1a]/40" />
        <div className="container relative">
          <div className="max-w-3xl animate-fade-up">
            <p className="mb-5 inline-flex max-w-full items-center rounded-full bg-[#0a1c38]/95 px-3 py-1.5 text-center text-[0.62rem] font-semibold uppercase leading-snug tracking-[0.14em] text-white shadow-sm ring-1 ring-[#1a3c73] sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.22em]">
              Bouwservice Heinenoord | Zuid-Holland
            </p>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
              Verbouwingen en timmerwerk op maat
            </h1>
            <p className="mb-8 max-w-xl text-lg text-[#dce8fb]">
              Van een verbouwing in huis tot een houten overkapping in de tuin. Ik denk
              met je mee, maak duidelijke afspraken en zorg voor een nette uitvoering.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#15803d] px-6 py-3 font-semibold text-white transition hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Bespreek je klus via WhatsApp
              </a>
              <Link
                href="/projecten"
                className="rounded-lg border border-[#8fb1e3] bg-[#06142b]/80 px-6 py-3 font-semibold transition hover:bg-[#0a1c38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Bekijk mijn projecten
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#06142b] py-16 md:py-24">
        <div className="container">
          <h2 className="mb-3 text-3xl font-bold md:text-4xl">Wat ik voor je kan maken</h2>
          <p className="mb-8 text-[#b8cdf0]">Voor klussen in en om het huis in Zuid-Holland en omgeving.</p>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.id}
                href={"/diensten#" + service.id}
                className="rounded-xl border border-[#1a3c73] bg-[#0a1c38] p-6 transition hover:bg-[#10274d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <h3 className="mb-3 text-xl font-semibold">{service.title}</h3>
                <p className="text-[#b8cdf0]">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="mb-3 text-3xl font-bold md:text-4xl">Mijn projecten</h2>
          <p className="mb-8 text-[#b8cdf0]">
            Bekijk foto&apos;s van mijn eigen werkzaamheden, ook tijdens de bouw.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.image}
                className="overflow-hidden rounded-xl border border-[#1a3c73] bg-[#0a1c38]"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                    style={{ objectPosition: project.position }}
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="mt-2 text-[#b8cdf0]">{project.description}</p>
                </div>
              </article>
            ))}
          </div>
          <Link
            href="/projecten"
            className="mt-6 inline-block font-semibold text-[#8fb1e3] underline underline-offset-4"
          >
            Alle projecten bekijken
          </Link>
        </div>
      </section>

      <section className="bg-[#06142b] py-16 md:py-24">
        <div className="container grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-bold">Zo werk ik</h2>
            <p className="text-lg text-[#b8cdf0]">
              Ik ben je directe aanspreekpunt. Ik bespreek je wensen, maak duidelijke
              afspraken en voer het werk netjes uit.
            </p>
          </div>
          <div className="rounded-xl border border-[#1a3c73] bg-[#0a1c38] p-6">
            <h2 className="mb-3 text-2xl font-bold">Heb je een klus in gedachten?</h2>
            <p className="mb-5 text-[#b8cdf0]">
              Ik werk vanuit Heinenoord in Zuid-Holland en omgeving. Stuur me foto&apos;s,
              de maten en een korte uitleg van je klus.
            </p>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-lg bg-[#15803d] px-6 py-3 font-semibold text-white transition hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Stuur een WhatsApp-bericht
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
