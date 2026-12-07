import type { Metadata } from "next";
import { WishlistClient } from "@/components/product/WishlistClient";

export const metadata: Metadata = {
  title: "Saved Wishlist",
  description:
    "Your curated Maison Vaucher wishlist saved locally without requiring an account.",
};

export default function WishlistPage() {
  return (
    <div className="min-h-[100dvh] bg-[#0B0B0B] text-[#F5F2EB]">
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C9A24B]">
          PRIVATE SELECTION
        </p>
        <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-4xl">
          Saved Wishlist
        </h1>
        <p className="mt-2 mb-10 text-sm text-[#A8A29E]">
          Saved locally in your browser with zero account required.
        </p>
        <WishlistClient />
      </main>
    </div>
  );
}
