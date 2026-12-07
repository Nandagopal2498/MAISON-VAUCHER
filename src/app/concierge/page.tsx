import type { Metadata } from "next";
import { salons, CONCIERGE_CONTACT } from "@/data/salons";
import { ConciergeForm } from "@/components/concierge/ConciergeForm";

export const metadata: Metadata = {
  title: "Collector Concierge | Private Viewing",
  description:
    "Arrange a private viewing at Maison Vaucher's Mumbai Flagship Salon or Geneva Atelier, or request bespoke timepiece sourcing.",
};

export default function ConciergePage() {
  return (
    <div className="min-h-[100dvh] bg-[#0B0B0B] text-[#F5F2EB]">
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C9A24B]">
          PRIVATE SALON APPOINTMENTS
        </p>
        <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-4xl">
          Collector Concierge
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A8A29E] sm:text-base">
          Experience curated timepieces in person at our Kala Ghoda salon or
          Geneva atelier, or request private sourcing across independent
          maisons.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ConciergeForm />
          </div>

          <div className="space-y-4 lg:col-span-5">
            {salons.map((salon) => (
              <div
                key={salon.id}
                className="rounded-sm border border-[#222222] bg-[#111111] p-5"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A24B]">
                  {salon.label}
                </p>
                <p className="mt-2 text-sm text-[#F5F2EB]">{salon.address}</p>
                {salon.hours || salon.phone ? (
                  <p className="mt-1.5 text-xs text-[#A8A29E]">
                    {[salon.hours, salon.phone].filter(Boolean).join(" · ")}
                  </p>
                ) : null}
              </div>
            ))}

            <div className="rounded-sm border border-[#222222] bg-[#111111] p-5 text-xs text-[#A8A29E]">
              <p className="font-semibold uppercase tracking-wider text-[#F5F2EB]">
                Direct Horological Desk
              </p>
              <p className="mt-2">
                Email:{" "}
                <a
                  href={`mailto:${CONCIERGE_CONTACT.email}`}
                  className="text-[#C9A24B] hover:underline"
                >
                  {CONCIERGE_CONTACT.email}
                </a>
              </p>
              <p className="mt-1">
                WhatsApp:{" "}
                <a
                  href={CONCIERGE_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#C9A24B] hover:underline"
                >
                  {CONCIERGE_CONTACT.phone}
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
