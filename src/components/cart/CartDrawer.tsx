"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { products } from "@/data/products";
import { calculatePricing } from "@/lib/cart";
import { formatINR } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Button } from "@/components/ui/Button";

export function CartDrawer() {
  const {
    items,
    isHydrated,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();

  const { lines, subtotal } = calculatePricing(items, products);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-scrim/75 backdrop-blur-xs"
        onClick={closeDrawer}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-outline-subtle bg-surface-card shadow-2xl">
        <div className="flex items-center justify-between border-b border-outline-subtle px-6 py-4">
          <h2 className="font-heading text-xl font-semibold text-neutral-100">
            Your Cart
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="rounded-sm p-1.5 text-neutral-400 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {!isHydrated ? (
            <p className="text-sm text-neutral-400">Loading cart...</p>
          ) : lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="mb-4 h-10 w-10 text-primary/50" />
              <p className="font-heading text-lg font-semibold text-neutral-100">
                Your cart is empty
              </p>
              <p className="mt-2 text-xs text-neutral-400">
                Explore our curated Swiss timepieces to begin.
              </p>
              <Button
                href="/shop"
                variant="outline"
                size="sm"
                onClick={closeDrawer}
                className="mt-6"
              >
                Explore Collection
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-outline-subtle">
              {lines.map(({ productId, product, quantity, lineTotal }) => {
                if (!product) return null;
                return (
                <li key={productId} className="flex gap-4 py-4">
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={closeDrawer}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-sm border border-outline-subtle bg-surface-elevated"
                  >
                    <SafeImage
                      src={product.images[0]}
                      alt={`${product.brand} ${product.name}`}
                      fallbackTitle={product.name}
                      fill
                      sizes="80px"
                      className="object-contain p-2"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-widest text-primary">
                          {product.brand}
                        </p>
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={closeDrawer}
                          className="font-heading text-sm font-semibold text-neutral-100 hover:text-primary"
                        >
                          {product.name}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-outline transition-colors hover:text-error"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <QuantityStepper
                        value={quantity}
                        min={1}
                        max={Math.max(1, Math.min(10, product.stock))}
                        onChange={(next) => updateQuantity(product.id, next)}
                        size="sm"
                      />
                      <span className="text-sm font-semibold text-neutral-100">
                        {formatINR(lineTotal)}
                      </span>
                    </div>
                  </div>
                </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {lines.length > 0 && (
          <div className="border-t border-outline-subtle bg-surface p-6">
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="text-neutral-400">Subtotal</span>
              <span className="text-lg font-semibold text-primary">
                {formatINR(subtotal)}
              </span>
            </div>
            <div className="space-y-2.5">
              <Button
                href="/checkout"
                variant="primary"
                size="md"
                onClick={closeDrawer}
                className="w-full"
              >
                Guest Checkout
              </Button>
              <Button
                href="/cart"
                variant="outline"
                size="sm"
                onClick={closeDrawer}
                className="w-full"
              >
                View Bag
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
