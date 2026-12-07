import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, RotateCcw, ShieldCheck } from "lucide-react";
import { WARRANTY_YEARS, RETURN_DAYS, REFUND_DAYS } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${WARRANTY_YEARS}-Year Warranty & Returns`,
  description: `Comprehensive ${WARRANTY_YEARS}-year mechanical warranty and ${RETURN_DAYS}-day unworn return policy on every Maison Vaucher acquisition.`,
};

export default function WarrantyPage() {
  return (
    <div className="min-h-[100dvh] bg-[#0B0B0B] text-[#F5F2EB]">
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C9A24B]">
          MAISON PROTECTION
        </p>
        <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-4xl">
          {WARRANTY_YEARS}-Year Maison Warranty &amp; Returns
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A8A29E] sm:text-base">
          Every timepiece acquired through Maison Vaucher carries our{" "}
          {WARRANTY_YEARS}-year mechanical and movement coverage, backed by our
          Mumbai and Geneva watchmaking benches.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-sm border border-[#222222] bg-[#111111] p-6">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C9A24B]/30 bg-[#C9A24B]/10 text-[#C9A24B]">
              <BadgeCheck className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl text-[#F5F2EB]">
              {WARRANTY_YEARS}-Year Mechanical Coverage
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#A8A29E]">
              <li>
                • Full coverage for movement accuracy, escapement, mainspring,
                and chronograph/complication modules.
              </li>
              <li>
                • Complimentary water-resistance pressure testing and gasket
                inspection every 24 months at our Kala Ghoda salon.
              </li>
              <li>
                • Insured two-way armored pickup across India for warranty
                servicing.
              </li>
            </ul>
          </section>

          <section
            id="returns"
            className="rounded-sm border border-[#222222] bg-[#111111] p-6"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C9A24B]/30 bg-[#C9A24B]/10 text-[#C9A24B]">
              <RotateCcw className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl text-[#F5F2EB]">
              Easy {RETURN_DAYS}-Day Returns
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#A8A29E]">
              <li>
                • Unworn timepieces with intact security tags, protective seals,
                and full box/papers may be returned within {RETURN_DAYS} days of
                delivery.
              </li>
              <li>
                • Complimentary armored return pickup arranged by our concierge.
              </li>
              <li>
                • Full INR refund processed to your original payment method
                within {REFUND_DAYS} business days after bench inspection.
              </li>
            </ul>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#C9A24B]/30 bg-[#111111] p-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-[#C9A24B]" />
            <p className="text-sm text-[#D4CFC5]">
              Need to initiate a warranty service or {RETURN_DAYS}-day return?
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#C9A24B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0B] transition-colors hover:bg-[#D8B45E]"
          >
            Contact Salon Concierge
          </Link>
        </div>
      </main>
    </div>
  );
}
