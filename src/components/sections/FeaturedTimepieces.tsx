import React from "react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";

export function FeaturedTimepieces() {
  const featuredBrands = ["FERRAGAMO", "VERSACE", "ASTON MARTIN", "GC"];
  const featured = featuredBrands
    .map((b) => products.find((p) => p.brand === b))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="border-b border-outline-subtle bg-surface py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              Curated Selection
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-neutral-100">
              Featured Timepieces
            </h2>
          </div>
          <Button href="/shop" variant="outline" size="sm">
            Explore Collection
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
