"use client";

import React from "react";
import Link from "next/link";
import { CartLine } from "@/lib/cart";
import { formatINR } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";
import { QuantityStepper } from "@/components/ui/QuantityStepper";

interface CartItemProps {
  line: CartLine;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export function CartItem({
  line,
  onUpdateQuantity,
  onRemove,
}: CartItemProps) {
  const { productId, product, quantity, lineTotal, available } = line;

  return (
    <div className="flex flex-col gap-5 rounded-sm border border-outline-subtle bg-surface-card p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <Link
          href={product ? `/product/${product.slug}` : "/shop"}
          className="relative h-24 w-24 shrink-0 overflow-hidden rounded-sm border border-outline-subtle bg-surface-elevated"
        >
          <SafeImage
            src={product?.images[0] ?? ""}
            alt={product ? `${product.brand} ${product.name}` : "Timepiece"}
            fallbackTitle={product?.name ?? "Timepiece"}
            fill
            sizes="96px"
            className="object-contain p-2"
          />
        </Link>

        <div>
          <p className="text-[11px] font-medium uppercase tracking-widest text-primary">
            {product ? product.brand : "Maison Vaucher"}
          </p>
          <Link
            href={product ? `/product/${product.slug}` : "/shop"}
            className="mt-0.5 block font-heading text-lg font-semibold text-neutral-100 transition-colors hover:text-primary"
          >
            {product ? product.name : "Timepiece"}
          </Link>
          {available ? (
            <p className="mt-1 text-xs text-neutral-400">
              2-Year Maison Warranty · Insured Delivery
            </p>
          ) : (
            <p className="mt-1 text-xs font-medium text-error">
              No longer available — remove to proceed
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-6 sm:justify-end">
        {available && product ? (
          <QuantityStepper
            value={quantity}
            min={1}
            max={Math.max(1, Math.min(10, product.stock))}
            onChange={(next) => onUpdateQuantity(productId, next)}
          />
        ) : (
          <span className="text-xs text-outline">Unavailable</span>
        )}

        <div className="min-w-[7rem] text-right">
          <p className="text-base font-semibold text-neutral-100">
            {available ? formatINR(lineTotal) : "—"}
          </p>
          <button
            type="button"
            onClick={() => onRemove(productId)}
            aria-label={`Remove ${product?.name ?? "item"} from bag`}
            className="mt-1 text-[11px] font-medium uppercase tracking-wider text-neutral-400 transition-colors hover:text-error focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            REMOVE
          </button>
        </div>
      </div>
    </div>
  );
}
