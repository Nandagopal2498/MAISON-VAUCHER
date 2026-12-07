"use client";

import React from "react";
import { formatINR } from "@/lib/format";
import { PromoCodeInput } from "@/components/cart/PromoCodeInput";
import { Button } from "@/components/ui/Button";

interface OrderSummaryProps {
  subtotal: number;
  discount: number;
  total: number;
  promoCode: string | null;
  hasUnavailableItems: boolean;
  onApplyPromo: (code: string) => { ok: boolean; error?: string };
  onRemovePromo: () => void;
}

export function OrderSummary({
  subtotal,
  discount,
  total,
  promoCode,
  hasUnavailableItems,
  onApplyPromo,
  onRemovePromo,
}: OrderSummaryProps) {
  return (
    <div className="rounded-sm border border-outline-subtle bg-surface-card p-6">
      <h2 className="mb-5 font-heading text-xl font-semibold text-neutral-100">
        Order Summary
      </h2>

      <PromoCodeInput
        appliedCode={promoCode}
        onApply={onApplyPromo}
        onRemove={onRemovePromo}
      />

      <div className="mt-6 space-y-3 border-t border-outline-subtle pt-5 text-xs">
        <div className="flex justify-between text-neutral-400">
          <span>Subtotal</span>
          <span className="font-medium text-neutral-100">
            {formatINR(subtotal)}
          </span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-success">
            <span>Privilege Discount ({promoCode})</span>
            <span>−{formatINR(discount)}</span>
          </div>
        )}

        <div className="flex justify-between text-neutral-400">
          <span>Insured Armored Shipping</span>
          <span className="font-medium text-primary">Complimentary</span>
        </div>
      </div>

      <div
        aria-live="polite"
        className="mt-5 flex items-baseline justify-between border-t border-outline-subtle pt-5"
      >
        <span className="text-sm font-semibold text-neutral-100">
          Total (Incl. GST)
        </span>
        <span className="font-heading text-2xl font-semibold text-primary">
          {formatINR(total)}
        </span>
      </div>

      {hasUnavailableItems && (
        <p role="alert" className="mt-4 text-xs text-error">
          Please remove unavailable items before proceeding to checkout.
        </p>
      )}

      <Button
        href="/checkout"
        variant={hasUnavailableItems ? "disabled" : "primary"}
        size="lg"
        disabled={hasUnavailableItems}
        className="mt-6 w-full"
      >
        PROCEED TO GUEST CHECKOUT
      </Button>

      <p className="mt-4 text-center text-[11px] leading-relaxed text-neutral-400">
        No account or sign-in required. Saved automatically in your browser.
      </p>
    </div>
  );
}
