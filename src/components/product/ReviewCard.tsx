import React from "react";
import { Star } from "lucide-react";
import { ProductReview } from "@/types";

export function ReviewCard({ review }: { review: ProductReview }) {
  return (
    <blockquote className="flex flex-col justify-between rounded-sm border border-outline-subtle bg-surface-card p-6">
      <div>
        <div className="mb-3 flex items-center gap-1 text-primary">
          {Array.from({ length: review.rating }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-primary" />
          ))}
        </div>
        <p className="text-sm leading-relaxed text-neutral-300">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>
      <footer className="mt-5 flex items-center justify-between border-t border-outline-subtle pt-4 text-xs">
        <span className="font-medium text-neutral-100">{review.name}</span>
        <span className="text-neutral-400">{review.city}</span>
      </footer>
    </blockquote>
  );
}
