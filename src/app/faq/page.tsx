import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { faqItems } from "@/data/faq";
import { FaqHashOpener } from "@/components/faq/FaqHashOpener";

export const metadata: Metadata = {
  title: "FAQ | Maison Vaucher",
  description:
    "Everything you need to know about guest acquisition, INR payments, and insured delivery.",
  openGraph: {
    title: "FAQ | Maison Vaucher",
    description:
      "Everything you need to know about guest acquisition, INR payments, and insured delivery.",
  },
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const serializedJsonLd = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  return (
    <div className="mx-auto max-w-[720px] px-4 py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializedJsonLd }}
      />
      <FaqHashOpener />

      <div className="mb-10 border-b border-outline-subtle pb-6">
        <h1 className="font-heading text-3xl font-semibold text-neutral-100 sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-sm text-neutral-300">
          Everything you need to know about guest acquisition, INR payments, and
          insured delivery.
        </p>
      </div>

      <div className="space-y-4">
        {faqItems.map((item, idx) => (
          <details
            key={item.id}
            id={item.id}
            open={idx === 0}
            className="scroll-mt-24 rounded-sm border border-outline-gold-subtle bg-surface-card transition-colors open:border-outline-gold"
          >
            <summary className="flex cursor-pointer list-none items-center gap-3 p-5 font-heading text-lg font-semibold text-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <span
                aria-hidden="true"
                className="faq-marker-closed text-xs text-primary"
              >
                ▶
              </span>
              <span
                aria-hidden="true"
                className="faq-marker-open text-xs text-primary"
              >
                ▼
              </span>
              <span>{item.question}</span>
            </summary>
            <div className="border-t border-outline-subtle/60 px-5 pb-5 pt-3 text-sm leading-relaxed text-neutral-300">
              {item.answer}
            </div>
          </details>
        ))}
      </div>

      <p className="mt-8 text-xs text-neutral-400">
        Still have a question?{" "}
        <Link
          href="/contact"
          className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Contact our concierge
        </Link>
      </p>
    </div>
  );
}
