import { Metadata } from "next";
import { shippingCards } from "@/data/shipping";
import { MobilePageHeader } from "@/components/layout/MobilePageHeader";
import { MobilePageFooter } from "@/components/layout/MobilePageFooter";

export const metadata: Metadata = {
  title: "Shipping & Returns | Maison Vaucher",
  description:
    "Complimentary insured armored courier across India, same-day white-glove delivery in Mumbai & Delhi, and 14-day easy returns.",
};

function renderWithNonBreakingRupee(text: string) {
  const parts = text.split(/(₹[\d,]+)/g);
  return parts.map((part, idx) =>
    part.startsWith("₹") ? (
      <span key={idx} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

export default function ShippingPage() {
  return (
    <div className="min-h-[100dvh] bg-[#0B0B0B] text-[#F5F2EB]">
      <MobilePageHeader />

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 md:py-16 lg:px-8">
        <h1 className="font-serif text-3xl font-normal tracking-tight text-[#F5F2EB] sm:text-4xl">
          Shipping &amp; Returns
        </h1>

        <section
          aria-label="Shipping and Return Policies"
          className="mt-6 grid grid-cols-1 gap-4 md:mt-10 lg:grid-cols-3 lg:gap-6"
        >
          {shippingCards.map((card) => (
            <div
              key={card.title}
              className="rounded-sm border border-[#222222] bg-[#111111] p-5 sm:p-6"
            >
              {card.eyebrow ? (
                <p className="mb-2 text-[11px] font-semibold tracking-[0.18em] text-[#C9A24B] uppercase">
                  {card.eyebrow}
                </p>
              ) : null}
              <h2 className="font-serif text-2xl font-normal leading-snug text-[#F5F2EB]">
                {renderWithNonBreakingRupee(card.title)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A8A29E]">
                {renderWithNonBreakingRupee(card.description)}
              </p>
            </div>
          ))}
        </section>
      </main>

      <MobilePageFooter />
    </div>
  );
}
