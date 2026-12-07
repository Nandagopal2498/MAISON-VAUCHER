"use client";

import React, { useSyncExternalStore } from "react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

const RECENTLY_VIEWED_KEY = "mv-recently-viewed";
const emptySubscribe = () => () => {};

function readRecentIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(RECENTLY_VIEWED_KEY);
    const list = raw ? (JSON.parse(raw) as string[]) : [];
    return Array.isArray(list) ? list.slice(0, 4) : [];
  } catch {
    return [];
  }
}

export function RecentlyViewed() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return null;
  }

  const recentIds = readRecentIds();
  const recentProducts = recentIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is (typeof products)[number] => Boolean(p));

  if (recentProducts.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Recently Viewed Timepieces"
      className="border-b border-outline-subtle bg-surface py-14 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            YOUR BROWSING HISTORY
          </p>
          <h2 className="mt-2 font-heading text-3xl font-semibold text-neutral-100">
            Recently Viewed
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recentProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
