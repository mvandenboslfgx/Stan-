import type { Metadata } from "next";
import { services, whatsapp } from "../bouwservice-content";

export const metadata: Metadata = {
  title: "Diensten | S. Vermeulen Bouwservice",
  description:
    "Verbouwingen, renovaties, timmerwerk, Douglas overkappingen, schuttingen, vlonders, dakterrassen en vloeren in Zuid-Holland.",
};

export default function DienstenPage() {
  return (
    <main className="container py-16 md:py-24">
      <h1 className="mb-4 text-4xl font-bold md:text-6xl">Mijn werkzaamheden</h1>
      <p className="mb-10 max-w-3xl text-lg text-[#b8cdf0]">
        Ik help je met klussen in en om het huis. Vanuit Heinenoord werk ik in
        Zuid-Holland en omgeving.
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.id}
            id={service.id}
            className="scroll-mt-40 rounded-xl border border-[#1a3c73] bg-[#0a1c38] p-6 md:p-8"
          >
            <h2 className="mb-3 text-2xl font-semibold">{service.title}</h2>
            <p className="mb-6 text-[#b8cdf0]">{service.description}</p>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#8fb1e3] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Bespreek je wensen
            </a>
          </article>
        ))}
      </div>
    </main>
  );
}
