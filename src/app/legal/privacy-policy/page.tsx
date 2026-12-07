import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_ENTITY } from "@/data/salons";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Maison Vaucher protects your privacy with guest checkout, zero forced accounts, and Indian data protection compliance.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-[100dvh] bg-[#0B0B0B] text-[#F5F2EB]">
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C9A24B]">
          LEGAL &amp; PRIVACY
        </p>
        <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#A8A29E]">
          Effective Date: 01 January 2026 · {LEGAL_ENTITY.companyName}
        </p>

        <div className="mt-10 space-y-8 border-t border-[#222222] pt-8 text-sm leading-relaxed text-[#D4CFC5]">
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[#F5F2EB]">
              1. Zero Account Barriers &amp; Minimal Collection
            </h2>
            <p>
              Maison Vaucher operates exclusively on a guest checkout model. We
              do not require account registration, passwords, or persistent
              profiling to browse or acquire timepieces. Information you provide
              during checkout (name, email, phone number, delivery address, and
              PAN where mandated by Indian tax law) is used strictly to fulfill
              insured delivery and issue your GST invoice.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[#F5F2EB]">
              2. Payment Security &amp; Local Storage
            </h2>
            <p>
              We never store card numbers, CVV codes, expiry dates, or UPI IDs
              in browser storage or on our servers. Browser{" "}
              <code className="text-[#C9A24B]">localStorage</code> is used
              strictly for your shopping bag, wishlist, recently viewed
              timepieces, and guest order tracking references.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[#F5F2EB]">
              3. Grievance Officer &amp; Data Requests
            </h2>
            <p>
              In accordance with the Information Technology Act, 2000 and the
              Digital Personal Data Protection Act, you may contact our
              Grievance Officer for data access or deletion requests:
            </p>
            <div className="mt-3 rounded-sm border border-[#222222] bg-[#111111] p-4 text-xs text-[#A8A29E]">
              <p className="font-semibold text-[#F5F2EB]">
                {LEGAL_ENTITY.grievanceOfficer.name} (
                {LEGAL_ENTITY.grievanceOfficer.designation})
              </p>
              <p className="mt-1">
                Email: {LEGAL_ENTITY.grievanceOfficer.email} · Phone:{" "}
                {LEGAL_ENTITY.grievanceOfficer.phone}
              </p>
              <p className="mt-1">
                Hours: {LEGAL_ENTITY.grievanceOfficer.hours}
              </p>
            </div>
          </section>

          <div className="pt-4">
            <Link
              href="/legal/terms"
              className="text-xs font-medium uppercase tracking-wider text-[#C9A24B] hover:underline"
            >
              Read Terms &amp; Indian E-Commerce Disclosures →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
