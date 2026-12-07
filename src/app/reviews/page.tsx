import type { Metadata } from "next";
import Link from "next/link";
import { Star, ShieldCheck } from "lucide-react";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Collector Reviews",
  description:
    "Aggregated collector notes and ratings across all 47 curated timepieces at Maison Vaucher.",
};

export default function ReviewsPage() {
  const totalReviews = products.reduce((sum, p) => sum + p.reviewCount, 0);
  const weightedSum = products.reduce(
    (sum, p) => sum + p.rating * p.reviewCount,
    0
  );
  const averageRating =
    totalReviews > 0 ? (weightedSum / totalReviews).toFixed(1) : "4.9";

  const aggregatedReviews = products.flatMap((product) =>
    product.reviews.slice(0, 1).map((rev) => ({
      ...rev,
      key: `${product.id}-${rev.id}`,
      productName: product.name,
      productBrand: product.brand,
      productSlug: product.slug,
      productRating: product.rating,
    }))
  );

  return (
    <div className="min-h-[100dvh] bg-[#0B0B0B] text-[#F5F2EB]">
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-4 border-b border-[#222222] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C9A24B]">
              COLLECTOR REVIEWS
            </p>
            <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-4xl">
              Vault Collector Notes
            </h1>
          </div>

          <div className="flex items-center gap-3 rounded-sm border border-[#C9A24B]/30 bg-[#111111] px-4 py-2.5">
            <div className="flex items-center gap-1 text-[#C9A24B]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#C9A24B]" />
              ))}
            </div>
            <span className="text-sm font-semibold text-[#F5F2EB]">
              {averageRating} / 5.0
            </span>
            <span className="text-xs text-[#A8A29E]">
              from {totalReviews.toLocaleString("en-IN")} reviews
            </span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {aggregatedReviews.map((review) => (
            <blockquote
              key={review.key}
              className="flex flex-col justify-between rounded-sm border border-[#222222] bg-[#111111] p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-[#C9A24B]">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#C9A24B]" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-sm border border-[#C9A24B]/30 bg-[#C9A24B]/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#C9A24B]">
                    <ShieldCheck className="h-3 w-3" />
                    SAMPLE REVIEW
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#D4CFC5]">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <footer className="mt-auto pt-6">
                <div className="border-t border-[#222222] pt-4">
                  <p className="font-serif text-base text-[#F5F2EB]">
                    {review.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A8A29E]">
                    {review.city} ·{" "}
                    <Link
                      href={`/product/${review.productSlug}`}
                      className="text-[#C9A24B] hover:underline"
                    >
                      {review.productBrand} {review.productName}
                    </Link>
                  </p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </main>
    </div>
  );
}
