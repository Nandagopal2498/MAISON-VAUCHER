"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBag, Check, Bell } from "lucide-react";
import { Product } from "@/types";
import { formatINR } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { useCart } from "@/components/cart/CartProvider";

export function ProductDetailActions({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notifiedEmail, setNotifiedEmail] = useState<string | null>(null);
  const [notifyError, setNotifyError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isOutOfStock = !product.inStock || product.stock === 0;
  const maxQty = Math.max(1, Math.min(10, product.stock));

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    const res = addItem(product.id, quantity);
    if (res.ok) {
      setAdded(true);
      setError(null);
      setTimeout(() => setAdded(false), 1800);
    } else if (res.error) {
      setError(res.error);
    }
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    const res = addItem(product.id, quantity);
    if (res.ok) {
      setError(null);
      router.push("/checkout");
    } else if (res.error) {
      setError(res.error);
    }
  };

  return (
    <>
      <div className="space-y-4">
        {/* Quantity Row */}
        {!isOutOfStock && (
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-widest text-neutral-400">
              Quantity
            </span>
            <QuantityStepper
              value={quantity}
              min={1}
              max={maxQty}
              onChange={setQuantity}
            />
          </div>
        )}

        {/* Action Buttons */}
        {isOutOfStock ? (
          notifiedEmail ? (
            <div className="rounded-sm border border-outline-gold-subtle bg-primary-container/30 p-4 text-xs text-neutral-200">
              <p className="flex items-center gap-2 font-medium text-primary">
                <Check className="h-4 w-4" />
                Restock Alert Registered
              </p>
              <p className="mt-1 text-neutral-300">
                We will notify <span className="font-medium">{notifiedEmail}</span> when{" "}
                {product.name} returns to the vault.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const trimmed = notifyEmail.trim();
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
                  setNotifyError("Please enter a valid email address.");
                  return;
                }
                setNotifyError(null);
                try {
                  const raw = window.localStorage.getItem("mv-restock-alerts");
                  const list = raw ? (JSON.parse(raw) as unknown[]) : [];
                  list.push({
                    productId: product.id,
                    email: trimmed,
                    createdAt: new Date().toISOString(),
                  });
                  window.localStorage.setItem(
                    "mv-restock-alerts",
                    JSON.stringify(list)
                  );
                } catch {
                  // Ignore storage errors
                }
                setNotifiedEmail(trimmed);
              }}
              className="space-y-2.5"
            >
              <label
                htmlFor="restock-notify-email"
                className="block text-[11px] font-medium uppercase tracking-wider text-neutral-300"
              >
                Notify me when back in stock
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="restock-notify-email"
                  type="email"
                  required
                  value={notifyEmail}
                  onChange={(e) => {
                    setNotifyEmail(e.target.value);
                    if (notifyError) setNotifyError(null);
                  }}
                  placeholder="collector@domain.in"
                  className="min-h-[44px] flex-1 rounded-sm border border-outline-subtle bg-surface px-3.5 py-2 text-base text-neutral-100 placeholder:text-neutral-500 focus:border-primary focus:outline-none"
                />
                <Button type="submit" variant="outline" size="md">
                  <Bell className="h-4 w-4" />
                  Notify Me
                </Button>
              </div>
              {notifyError ? (
                <p role="alert" className="text-xs text-error">
                  {notifyError}
                </p>
              ) : null}
            </form>
          )
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Button
              variant="primary"
              size="md"
              onClick={handleAddToCart}
              className="w-full"
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  Add to Cart
                </>
              )}
            </Button>

            <Button
              variant="outline"
              size="md"
              onClick={handleBuyNow}
              className="w-full"
            >
              Buy Now
            </Button>
          </div>
        )}

        {error && (
          <p className="text-xs text-warning" role="alert">
            {error}
          </p>
        )}

        <div>
          <Link
            href={`/contact?ref=${encodeURIComponent(product.slug)}`}
            className="inline-block text-xs font-medium uppercase tracking-wider text-primary underline underline-offset-4 transition-colors hover:text-primary-hover"
          >
            Enquire about this timepiece →
          </Link>
        </div>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-outline-subtle bg-surface/95 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-neutral-400">
            {product.brand}
          </p>
          <p className="text-sm font-semibold text-primary">
            {formatINR(product.price)}
          </p>
        </div>
        <Button
          variant={isOutOfStock ? "disabled" : "primary"}
          size="sm"
          disabled={isOutOfStock}
          onClick={handleAddToCart}
        >
          {isOutOfStock ? "Out of Stock" : "Add to Cart"}
        </Button>
      </div>
    </>
  );
}
