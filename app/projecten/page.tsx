import type { Metadata } from "next";
import Image from "next/image";
import { albums, projects, whatsapp } from "../bouwservice-content";

export const metadata: Metadata = {
  title: "Projecten | S. Vermeulen Bouwservice",
  description:
    "Bekijk eigen klusfoto's en een video van mijn timmerwerk, overkappingen, schuttingen en houtconstructies.",
};

export default function ProjectenPage() {
  return (
    <main className="container py-16 md:py-24">
      <h1 className="mb-4 text-4xl font-bold md:text-6xl">Mijn projecten</h1>
      <p className="mb-10 max-w-3xl text-lg text-[#b8cdf0]">
        Hier laat ik zien waar ik aan werk en wat ik maak. Van houten overkappingen tot
        timmerwerk op locatie. Geen verzonnen voor/na-beelden: dit zijn echte klussen.
      </p>

      <div className="grid gap-8 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.image}
            className="overflow-hidden rounded-xl border border-[#1a3c73] bg-[#0a1c38]"
          >
            <a
              href={project.image}
              aria-label={"Bekijk foto: " + project.title}
              className="relative block aspect-[4/3] bg-[#06142b]"
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-contain"
              />
            </a>
            <div className="p-6">
              <h2 className="mb-2 text-2xl font-semibold">{project.title}</h2>
              <p className="text-[#b8cdf0]">{project.description}</p>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-12" aria-labelledby="projectvideo">
        <h2 id="projectvideo" className="mb-3 text-3xl font-bold">
          Een kijkje tijdens het werk
        </h2>
        <p className="mb-6 text-[#b8cdf0]">
          In deze video zie je werkzaamheden aan een houten gebouw tijdens de uitvoering.
          De video speelt niet automatisch af.
        </p>
        <div className="max-w-4xl overflow-hidden rounded-xl border border-[#1a3c73] bg-black">
          <video
            controls
            playsInline
            preload="none"
            poster="/projects/klant-2026/projectvideo-poster.webp"
            aria-label="Projectvideo: werkzaamheden aan een houten gebouw"
            className="aspect-video w-full object-contain"
          >
            <source src="/projects/klant-2026/projectvideo.mp4" type="video/mp4" />
            Je browser ondersteunt geen videoweergave.{" "}
            <a href="/projects/klant-2026/projectvideo.mp4">Bekijk de video</a>.
          </video>
        </div>
      </section>

      {albums.map((album) => (
        <section key={album.folder} className="mt-12" aria-labelledby={album.folder}>
          <h2 id={album.folder} className="mb-5 text-2xl font-semibold">
            {album.title}
          </h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
            {Array.from({ length: album.count }, (_, i) => {
              const src =
                "/projects/" +
                album.folder +
                "/" +
                album.prefix +
                "-" +
                (i + 1) +
                ".webp";
              return (
                <a
                  key={src}
                  href={src}
                  aria-label={album.title + " foto " + (i + 1)}
                  className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-[#06142b]"
                >
                  <Image
                    src={src}
                    alt={album.title + " – projectfoto " + (i + 1)}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </a>
              );
            })}
          </div>
        </section>
      ))}

      <section className="mt-12 rounded-xl border border-[#1a3c73] bg-[#0a1c38] p-8">
        <h2 className="mb-3 text-2xl font-bold">Ook iets op maat laten maken?</h2>
        <p className="mb-5 text-[#b8cdf0]">
          Stuur me foto&apos;s en maten van je klus via WhatsApp.
        </p>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-lg bg-[#15803d] px-6 py-3 font-semibold text-white transition hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Neem contact op
        </a>
      </section>
    </main>
  );
}
