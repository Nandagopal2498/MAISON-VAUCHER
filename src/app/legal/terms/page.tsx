import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_ENTITY, CONCIERGE_CONTACT } from "@/data/salons";
import { MAX_INSURED_VALUE, RETURN_DAYS } from "@/lib/constants";
import { formatINR } from "@/lib/format";

export const metadata: Metadata = {
  title: "Terms & E-Commerce Disclosures",
  description:
    "Terms of acquisition, Indian E-Commerce seller disclosures, GST invoicing, and Grievance Officer details for Maison Vaucher.",
};

export default function TermsPage() {
  return (
    <div className="min-h-[100dvh] bg-[#0B0B0B] text-[#F5F2EB]">
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C9A24B]">
          LEGAL &amp; COMPLIANCE
        </p>
        <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-4xl">
          Terms of Acquisition
        </h1>
        <p className="mt-3 text-sm text-[#A8A29E]">
          Consumer Protection (E-Commerce) Rules, 2020 Disclosure · India
        </p>

        <div className="mt-10 space-y-8 border-t border-[#222222] pt-8 text-sm leading-relaxed text-[#D4CFC5]">
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[#F5F2EB]">
              1. Seller Entity Details
            </h2>
            <div className="rounded-sm border border-[#222222] bg-[#111111] p-5 text-xs leading-relaxed text-[#A8A29E]">
              <p className="font-semibold text-[#F5F2EB]">
                {LEGAL_ENTITY.companyName}
              </p>
              <p className="mt-1">CIN: {LEGAL_ENTITY.cin}</p>
              <p>GSTIN: {LEGAL_ENTITY.gstin}</p>
              <p>Registered Office: {LEGAL_ENTITY.registeredOffice}</p>
              <p>
                Customer Care: {CONCIERGE_CONTACT.email} ·{" "}
                {CONCIERGE_CONTACT.phone}
              </p>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[#F5F2EB]">
              2. Pricing, GST &amp; PAN Compliance
            </h2>
            <p>
              All prices displayed on Maison Vaucher are in Indian Rupees (INR)
              and inclusive of applicable Goods &amp; Services Tax (GST). In
              accordance with Indian Income Tax Rules (Rule 114B), a valid
              Permanent Account Number (PAN) is required for single-transaction
              acquisitions exceeding ₹2,00,000.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[#F5F2EB]">
              3. Insured Dispatch &amp; {RETURN_DAYS}-Day Returns
            </h2>
            <p>
              Every shipment is insured up to {formatINR(MAX_INSURED_VALUE)} per
              parcel until signature handover. Unworn timepieces with intact
              protective seals and provenance dossiers may be returned within{" "}
              {RETURN_DAYS} days of delivery.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[#F5F2EB]">
              4. Grievance Officer
            </h2>
            <div className="rounded-sm border border-[#222222] bg-[#111111] p-5 text-xs leading-relaxed text-[#A8A29E]">
              <p className="font-semibold text-[#F5F2EB]">
                {LEGAL_ENTITY.grievanceOfficer.name} —{" "}
                {LEGAL_ENTITY.grievanceOfficer.designation}
              </p>
              <p className="mt-1">
                Email: {LEGAL_ENTITY.grievanceOfficer.email}
              </p>
              <p>Phone: {LEGAL_ENTITY.grievanceOfficer.phone}</p>
              <p>Hours: {LEGAL_ENTITY.grievanceOfficer.hours}</p>
            </div>
          </section>

          <div className="flex flex-wrap gap-6 pt-4">
            <Link
              href="/legal/privacy-policy"
              className="text-xs font-medium uppercase tracking-wider text-[#C9A24B] hover:underline"
            >
              Privacy Policy →
            </Link>
            <Link
              href="/warranty"
              className="text-xs font-medium uppercase tracking-wider text-[#C9A24B] hover:underline"
            >
              Warranty &amp; Returns →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
