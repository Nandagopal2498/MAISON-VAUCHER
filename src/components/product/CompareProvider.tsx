"use client";

import React, { createContext, useContext, useState } from "react";
import Link from "next/link";
import { X, GitCompareArrows } from "lucide-react";
import { products } from "@/data/products";
import { formatINR } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";

interface CompareContextValue {
  compareIds: string[];
  toggleCompare: (productId: string) => void;
  isCompared: (productId: string) => boolean;
  clearCompare: () => void;
}

const CompareContext = createContext<CompareContextValue | null>(null);

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    return {
      compareIds: [] as string[],
      toggleCompare: () => {},
      isCompared: () => false,
      clearCompare: () => {},
    };
  }
  return ctx;
}

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  const toggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), productId];
      }
      return [...prev, productId];
    });
  };

  const isCompared = (productId: string) => compareIds.includes(productId);
  const clearCompare = () => {
    setCompareIds([]);
    setModalOpen(false);
  };

  const selectedProducts = compareIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is (typeof products)[number] => Boolean(p));

  return (
    <CompareContext.Provider
      value={{ compareIds, toggleCompare, isCompared, clearCompare }}
    >
      {children}

      {selectedProducts.length > 0 && (
        <div className="fixed bottom-4 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 flex-wrap items-center justify-between gap-3 rounded-sm border border-[#C9A24B]/60 bg-[#111111]/95 px-4 py-3 shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-3">
            <GitCompareArrows className="hidden h-4 w-4 shrink-0 text-[#C9A24B] sm:block" />
            <div className="flex items-center gap-2">
              {selectedProducts.map((p) => (
                <div
                  key={p.id}
                  className="relative flex items-center gap-1.5 rounded-sm border border-[#2A2A2A] bg-[#0B0B0B] p-1 pr-2"
                >
                  <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-sm bg-[#161616]">
                    <SafeImage
                      src={p.images[0]}
                      alt={`${p.brand} ${p.name}`}
                      fallbackTitle={p.name}
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </div>
                  <span className="hidden max-w-[90px] truncate text-[11px] text-[#F5F2EB] sm:inline">
                    {p.name}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${p.name} from compare`}
                    onClick={() => toggleCompare(p.id)}
                    className="flex h-5 w-5 items-center justify-center rounded-full text-[#A8A29E] hover:bg-[#222222] hover:text-[#F5F2EB]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={clearCompare}
              className="min-h-[36px] px-2.5 text-xs text-[#A8A29E] underline-offset-2 hover:text-[#F5F2EB] hover:underline"
            >
              Clear
            </button>
            <button
              type="button"
              disabled={selectedProducts.length < 2}
              onClick={() => setModalOpen(true)}
              className="min-h-[36px] rounded-sm bg-[#C9A24B] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0B] transition-colors hover:bg-[#D8B45E] disabled:opacity-40"
            >
              Compare ({selectedProducts.length}/3)
            </button>
          </div>
        </div>
      )}

      {modalOpen && selectedProducts.length >= 2 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Compare Timepieces"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-sm border border-[#2A2A2A] bg-[#0B0B0B] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between border-b border-[#222222] pb-4">
              <h2 className="font-serif text-2xl text-[#F5F2EB]">
                Timepiece Comparison
              </h2>
              <button
                type="button"
                aria-label="Close comparison"
                onClick={() => setModalOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#222222] text-[#A8A29E] hover:border-[#C9A24B] hover:text-[#F5F2EB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#222222]">
                    <th className="py-3 pr-4 text-[11px] uppercase tracking-wider text-[#A8A29E]">
                      Specification
                    </th>
                    {selectedProducts.map((p) => (
                      <th key={p.id} className="px-3 py-3 align-top">
                        <div className="relative mb-2 aspect-square w-24 overflow-hidden rounded-sm bg-[#161616]">
                          <SafeImage
                            src={p.images[0]}
                            alt={`${p.brand} ${p.name}`}
                            fallbackTitle={p.name}
                            fill
                            sizes="96px"
                            className="object-cover"
                          />
                        </div>
                        <p className="text-[10px] uppercase tracking-widest text-[#C9A24B]">
                          {p.brand}
                        </p>
                        <Link
                          href={`/product/${p.slug}`}
                          onClick={() => setModalOpen(false)}
                          className="font-serif text-sm font-normal text-[#F5F2EB] hover:text-[#C9A24B]"
                        >
                          {p.name}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1E1E1E] text-[#D4CFC5]">
                  <tr>
                    <td className="py-3 pr-4 text-[#A8A29E]">Price (INR)</td>
                    {selectedProducts.map((p) => (
                      <td key={p.id} className="px-3 py-3 font-semibold text-[#F5F2EB]">
                        {formatINR(p.price)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#A8A29E]">Case Size</td>
                    {selectedProducts.map((p) => (
                      <td key={p.id} className="px-3 py-3">
                        {p.specs.caseSize}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#A8A29E]">Case Material</td>
                    {selectedProducts.map((p) => (
                      <td key={p.id} className="px-3 py-3">
                        {p.specs.caseMaterial}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#A8A29E]">Movement</td>
                    {selectedProducts.map((p) => (
                      <td key={p.id} className="px-3 py-3">
                        {p.specs.movement}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#A8A29E]">Water Resistance</td>
                    {selectedProducts.map((p) => (
                      <td key={p.id} className="px-3 py-3">
                        {p.specs.waterResistance}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#A8A29E]">Strap</td>
                    {selectedProducts.map((p) => (
                      <td key={p.id} className="px-3 py-3">
                        {p.specs.strap}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#A8A29E]">Availability</td>
                    {selectedProducts.map((p) => (
                      <td key={p.id} className="px-3 py-3">
                        {p.inStock ? "In Stock" : "Out of Stock"}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </CompareContext.Provider>
  );
}
