"use client";

import React, { useState } from "react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";

type TabType = "new" | "best";

export function NewArrivalsBestSellers() {
  const [activeTab, setActiveTab] = useState<TabType>("new");

  const newArrivalSlugs = [
    "fluted-noir-steel",
    "signio-rose-gold-emerald",
    "british-racing-green-chronograph",
    "fluted-rose-two-tone-mop",
  ];
  const bestSellerSlugs = [
    "fluted-emerald-gold-mop",
    "cushion-ice-blue-integrated",
    "fluted-crimson-multifunction",
    "gold-chronograph-gift-set",
  ];

  const items = (activeTab === "new" ? newArrivalSlugs : bestSellerSlugs)
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="border-b border-outline-subtle bg-surface py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              Vault Highlights
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-neutral-100">
              {activeTab === "new" ? "New Arrivals" : "Best Sellers"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Toggle Tabs */}
            <div
              role="tablist"
              aria-label="Filter between New Arrivals and Best Sellers"
              className="inline-flex rounded-sm border border-outline-subtle bg-surface-card p-1"
            >
              <button
                role="tab"
                aria-selected={activeTab === "new"}
                onClick={() => setActiveTab("new")}
                className={`rounded-sm px-5 py-2 text-xs font-medium uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  activeTab === "new"
                    ? "bg-primary text-surface"
                    : "text-neutral-300 hover:text-primary"
                }`}
              >
                New Arrivals
              </button>
              <button
                role="tab"
                aria-selected={activeTab === "best"}
                onClick={() => setActiveTab("best")}
                className={`rounded-sm px-5 py-2 text-xs font-medium uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  activeTab === "best"
                    ? "bg-primary text-surface"
                    : "text-neutral-300 hover:text-primary"
                }`}
              >
                Best Sellers
              </button>
            </div>

            <Button
              href={activeTab === "new" ? "/shop?sort=newest" : "/shop"}
              variant="outline"
              size="sm"
            >
              View All
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              badgeOverride={activeTab === "new" ? "NEW" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
