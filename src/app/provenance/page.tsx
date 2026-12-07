import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Microscope, FileCheck2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Authentication & Provenance",
  description:
    "100% genuine provenance guaranteed through Maison Vaucher's 24-point WOSTEP-certified horological inspection.",
};

const steps = [
  {
    icon: Microscope,
    title: "24-Point Bench Inspection",
    description:
      "Every timepiece undergoes movement amplitude testing, beat-error calibration, caseback engraving verification, and ultraviolet lume inspection by WOSTEP-certified watchmakers.",
  },
  {
    icon: FileCheck2,
    title: "Serialized Provenance Dossier",
    description:
      "Each acquisition ships with a signed Maison Vaucher Provenance Certificate recording serial numbers, caliber health metrics, and customs/import clearance.",
  },
  {
    icon: ShieldCheck,
    title: "100% Genuine Guarantee",
    description:
      "We guarantee lifetime authenticity on every watch sold. Should any discrepancy ever arise, Maison Vaucher provides an immediate 100% buyback.",
  },
];

export default function ProvenancePage() {
  return (
    <div className="min-h-[100dvh] bg-[#0B0B0B] text-[#F5F2EB]">
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C9A24B]">
          AUTHENTICATION PROTOCOL
        </p>
        <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-4xl">
          100% Genuine Provenance
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A8A29E] sm:text-base">
          Before any timepiece enters the Maison Vaucher vault, it is inspected
          at our Geneva or Mumbai bench to verify mechanical originality and
          documented lineage.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="rounded-sm border border-[#222222] bg-[#111111] p-6"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C9A24B]/30 bg-[#C9A24B]/10 text-[#C9A24B]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-xl text-[#F5F2EB]">
                  {step.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A8A29E]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/shop"
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#C9A24B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0B] transition-colors hover:bg-[#D8B45E]"
          >
            Explore Authenticated Vault
          </Link>
          <Link
            href="/concierge"
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#C9A24B]/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24B] transition-colors hover:bg-[#C9A24B]/10"
          >
            Book Private Viewing
          </Link>
        </div>
      </main>
    </div>
  );
}
