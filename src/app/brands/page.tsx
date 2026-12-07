import type { Metadata } from "next";
import Link from "next/link";
import { MAISONS, products } from "@/data/products";

export const metadata: Metadata = {
  title: "Maisons & Brands",
  description:
    "Explore all 20 independent horological maisons curated by Maison Vaucher.",
};

export default function BrandsPage() {
  return (
    <div className="min-h-[100dvh] bg-[#0B0B0B] text-[#F5F2EB]">
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C9A24B]">
          CURATED MANUFACTURES
        </p>
        <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-4xl">
          Maisons
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A8A29E] sm:text-base">
          Select a maison to explore its authenticated timepieces currently
          available in our Geneva and Mumbai vault.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MAISONS.map((brand) => {
            const count = products.filter((p) => p.brand === brand).length;
            return (
              <Link
                key={brand}
                href={`/shop?brand=${encodeURIComponent(brand)}`}
                className="group flex min-h-[88px] flex-col justify-between rounded-sm border border-[#222222] bg-[#111111] p-5 transition-colors hover:border-[#C9A24B]"
              >
                <span className="font-serif text-lg text-[#F5F2EB] transition-colors group-hover:text-[#C9A24B]">
                  {brand}
                </span>
                <span className="mt-2 text-xs uppercase tracking-wider text-[#A8A29E]">
                  {count} {count === 1 ? "Timepiece" : "Timepieces"} →
                </span>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
