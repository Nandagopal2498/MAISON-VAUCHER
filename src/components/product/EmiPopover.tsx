"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Calculator } from "lucide-react";
import { formatINR } from "@/lib/format";

interface EmiTier {
  months: number;
  label: string;
  rateLabel: string;
  monthly: number;
  total: number;
}

function computeEmiTiers(price: number): EmiTier[] {
  const calc = (months: number, annualRate: number) => {
    if (annualRate === 0) {
      const monthly = Math.round(price / months);
      return { monthly, total: price };
    }
    const r = annualRate / 12 / 100;
    const factor = Math.pow(1 + r, months);
    const monthly = Math.round((price * r * factor) / (factor - 1));
    return { monthly, total: monthly * months };
  };

  return [
    { months: 3, label: "3 Months", rateLabel: "No-Cost EMI (0%)", ...calc(3, 0) },
    { months: 6, label: "6 Months", rateLabel: "No-Cost EMI (0%)", ...calc(6, 0) },
    { months: 12, label: "12 Months", rateLabel: "12% p.a.", ...calc(12, 12) },
    { months: 24, label: "24 Months", rateLabel: "12% p.a.", ...calc(24, 12) },
  ];
}

export function EmiPopover({
  price,
  compact = false,
}: {
  price: number;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, [open]);

  const minMonthly = Math.max(417, Math.round(price / 12));
  const tiers = computeEmiTiers(price);

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        className={`inline-flex items-center gap-1 text-left transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
          compact
            ? "mt-0.5 whitespace-nowrap text-[11px] text-neutral-300"
            : "text-xs text-neutral-300"
        }`}
      >
        <span>
          Incl. GST ·{" "}
          <span className="underline decoration-dotted underline-offset-2">
            EMI from {formatINR(minMonthly)}/mo
          </span>
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="EMI Breakdown"
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-full left-0 z-30 mb-2 w-72 rounded-sm border border-[#C9A24B]/50 bg-[#111111] p-4 shadow-2xl sm:w-80"
        >
          <div className="mb-3 flex items-center justify-between border-b border-[#222222] pb-2">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#C9A24B]">
              <Calculator className="h-3.5 w-3.5" />
              EMI Plans
            </div>
            <button
              type="button"
              aria-label="Close EMI breakdown"
              onClick={() => setOpen(false)}
              className="text-neutral-400 hover:text-neutral-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-2 text-[11px]">
            <div className="grid grid-cols-3 text-[10px] uppercase tracking-wider text-neutral-400">
              <span>Tenure</span>
              <span className="text-right">Monthly</span>
              <span className="text-right">Total</span>
            </div>
            {tiers.map((tier) => (
              <div
                key={tier.months}
                className="grid grid-cols-3 items-center border-t border-[#1E1E1E] pt-2"
              >
                <div>
                  <p className="font-medium text-neutral-100">{tier.label}</p>
                  <p className="text-[10px] text-[#C9A24B]">{tier.rateLabel}</p>
                </div>
                <span className="text-right font-semibold text-neutral-100">
                  {formatINR(tier.monthly)}
                </span>
                <span className="text-right text-neutral-300">
                  {formatINR(tier.total)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
