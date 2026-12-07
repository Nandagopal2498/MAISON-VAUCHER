import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/product/ShopClient";

export const metadata: Metadata = {
  title: "The Collection | Shop & Search",
  description:
    "Authenticated luxury and designer timepieces, ready for insured dispatch across India.",
  openGraph: {
    title: "The Collection | Maison Vaucher",
    description:
      "Authenticated luxury and designer timepieces, ready for insured dispatch across India.",
  },
};

function ShopSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 h-20 animate-pulse rounded-sm bg-surface-card" />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="hidden h-96 animate-pulse rounded-sm bg-surface-card lg:col-span-3 lg:block" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, idx) => (
            <div
              key={idx}
              className="h-96 animate-pulse rounded-sm border border-outline-subtle bg-surface-card"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopSkeleton />}>
      <ShopClient />
    </Suspense>
  );
}
