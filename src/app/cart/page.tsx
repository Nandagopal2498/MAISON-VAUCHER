"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { products } from "@/data/products";
import { calculatePricing } from "@/lib/cart";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CartItem } from "@/components/cart/CartItem";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { Button } from "@/components/ui/Button";

export default function CartPage() {
  const {
    items,
    isHydrated,
    promoCode,
    applyPromoCode,
    removePromoCode,
    updateQuantity,
    removeItem,
  } = useCart();

  const { lines, hasUnavailableItems, subtotal, discount, total } =
    calculatePricing(items, products, promoCode, "armored");

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Shopping Bag" }]}
      />

      <div className="mb-8 border-b border-outline-subtle pb-6">
        <h1 className="font-heading text-3xl font-semibold text-neutral-100 sm:text-4xl">
          Your Acquisition Bag
        </h1>
      </div>

      {!isHydrated ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="h-32 animate-pulse rounded-sm border border-outline-subtle bg-surface-card" />
            <div className="h-32 animate-pulse rounded-sm border border-outline-subtle bg-surface-card" />
          </div>
          <div className="h-80 animate-pulse rounded-sm border border-outline-subtle bg-surface-card lg:col-span-4" />
        </div>
      ) : lines.length === 0 ? (
        <div className="mx-auto max-w-xl rounded-sm border border-outline-subtle bg-surface-card px-6 py-16 text-center">
          <ShoppingBag className="mx-auto mb-4 h-10 w-10 text-primary/60" />
          <h2 className="font-heading text-2xl font-semibold text-neutral-100">
            Your bag is empty
          </h2>
          <p className="mt-2 text-sm text-neutral-400">
            Discover our curated Swiss mechanical timepieces to begin your
            acquisition.
          </p>
          <Button href="/shop" variant="primary" size="md" className="mt-6">
            Continue Shopping
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {lines.map((line) => (
              <CartItem
                key={line.productId}
                line={line}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
              />
            ))}
          </div>

          <div className="lg:col-span-4">
            <OrderSummary
              subtotal={subtotal}
              discount={discount}
              total={total}
              promoCode={promoCode}
              hasUnavailableItems={hasUnavailableItems}
              onApplyPromo={applyPromoCode}
              onRemovePromo={removePromoCode}
            />
          </div>
        </div>
      )}
    </div>
  );
}
