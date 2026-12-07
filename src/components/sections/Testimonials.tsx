import React from "react";
import Link from "next/link";
import { Star, ShieldCheck } from "lucide-react";
import { products } from "@/data/products";

const reviews = [
  {
    name: "Arjun Mehta",
    city: "Mumbai",
    date: "Nov 2026",
    rating: 5,
    watch: "FERRAGAMO Emerald Tachymeter Chronograph",
    slug: "emerald-tachymeter-chronograph",
    quote:
      "Seamless acquisition without any forced account creation. The provenance dossier and insured delivery were immaculate.",
  },
  {
    name: "Vikramaditya Singh",
    city: "New Delhi",
    date: "Oct 2026",
    rating: 5,
    watch: "VERSACE Medusa Tachymeter Gold",
    slug: "medusa-tachymeter-gold",
    quote:
      "Maison Vaucher understands serious collectors. Every specification was transparent, and the concierge arranged private viewing within hours.",
  },
  {
    name: "Rohan Kapoor",
    city: "Bengaluru",
    date: "Oct 2026",
    rating: 5,
    watch: "ASTON MARTIN Solar Powered Teal Chronograph",
    slug: "solar-powered-teal-chronograph",
    quote:
      "The condition of the timepiece exceeded expectations. Truly a calm, trustworthy experience from browsing to delivery.",
  },
];

export function Testimonials() {
  const totalReviews = products.reduce((sum, p) => sum + p.reviewCount, 0);
  const weightedSum = products.reduce(
    (sum, p) => sum + p.rating * p.reviewCount,
    0
  );
  const averageRating =
    totalReviews > 0 ? (weightedSum / totalReviews).toFixed(1) : "4.9";

  return (
    <section className="border-b border-outline-subtle bg-surface py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              Collector Reviews
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-neutral-100">
              Trusted by Private Collectors
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 rounded-sm border border-outline-gold-subtle bg-surface-card px-4 py-2.5">
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary" />
                ))}
              </div>
              <span className="text-sm font-semibold text-neutral-100">
                {averageRating} / 5.0
              </span>
              <span className="text-xs text-neutral-400">
                from {totalReviews.toLocaleString("en-IN")} reviews
              </span>
            </div>

            <Link
              href="/reviews"
              className="text-xs font-medium uppercase tracking-wider text-primary transition-colors hover:text-primary-hover"
            >
              View all reviews →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.map((review) => {
            const matchedProduct = products.find(
              (p) =>
                p.slug === review.slug ||
                `${p.brand} ${p.name}`.toLowerCase() ===
                  review.watch.toLowerCase()
            );
            const watchHref = matchedProduct
              ? `/product/${matchedProduct.slug}`
              : "/shop";

            return (
              <blockquote
                key={review.name}
                className="flex flex-col justify-between rounded-sm border border-outline-subtle bg-surface-card p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-primary">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-primary" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-sm border border-outline-gold-subtle bg-primary-container/60 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-primary">
                      <ShieldCheck className="h-3 w-3" />
                      COLLECTOR NOTE
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-300">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-auto pt-6">
                  <div className="flex items-center gap-3 border-t border-outline-subtle pt-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-outline-gold-subtle bg-primary-container text-xs font-semibold text-primary">
                      {review.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-heading text-base font-semibold text-neutral-100">
                          {review.name}
                        </p>
                        <span className="shrink-0 text-[11px] text-neutral-500">
                          {review.date}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-400">
                        {review.city} •{" "}
                        <Link
                          href={watchHref}
                          className="text-neutral-300 transition-colors hover:text-primary hover:underline underline-offset-2"
                        >
                          {review.watch}
                        </Link>
                      </p>
                    </div>
                  </div>
                </footer>
              </blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
}
