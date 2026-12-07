import React, { Suspense } from "react";
import type { Metadata } from "next";
import { TrackOrderClient } from "@/components/track/TrackOrderClient";

export const metadata: Metadata = {
  title: "Track Order | Maison Vaucher",
  description: "Track your Maison Vaucher guest order.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl px-4 py-16">
          <div className="h-64 animate-pulse rounded-sm border border-outline-subtle bg-surface-card" />
        </div>
      }
    >
      <TrackOrderClient />
    </Suspense>
  );
}
