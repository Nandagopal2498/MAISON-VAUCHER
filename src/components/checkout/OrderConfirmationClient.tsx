"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { BadgeCheck, Home, Store } from "lucide-react";
import {
  formatEstDeliveryShort,
  loadLastOrderFromStorage,
  OrderRecord,
} from "@/lib/order";
import { formatINR } from "@/lib/format";
import { ProductThumb } from "@/components/ui/ProductThumb";
import { Button } from "@/components/ui/Button";
import { GstInvoiceButton } from "@/components/checkout/GstInvoiceButton";

const emptySubscribe = () => () => {};

export function OrderConfirmationClient() {
  const [order] = useState<OrderRecord | null>(() => loadLastOrderFromStorage());
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (hydrated && order) {
      headingRef.current?.focus();
    }
  }, [hydrated, order]);

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center text-sm text-neutral-400">
        Loading order confirmation...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <div className="rounded-sm border border-outline-gold-subtle bg-surface-card p-8">
          <h1 className="font-heading text-2xl font-semibold text-neutral-100">
            No recent order found
          </h1>
          <p className="mt-2 text-sm text-neutral-300">
            Explore our curated collection to place a guest acquisition.
          </p>
          <Button href="/shop" variant="primary" size="lg" className="mt-6 w-full">
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  const firstName = order.name.split(" ")[0] || order.name;
  const estimatedDelivery = formatEstDeliveryShort(order.estDelivery);
  const courierLabel =
    order.deliveryMethod === "white-glove"
      ? "White-Glove Handover"
      : "Armored Vault";

  return (
    <div className="mx-auto max-w-4xl px-4 pb-12 sm:px-6 lg:px-8">
      {/* Mobile Header */}
      <div className="mb-6 flex items-center justify-between border-b border-outline-subtle py-3 md:hidden">
        <Link
          href="/"
          aria-label="Maison Vaucher home"
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-outline-subtle text-neutral-200 hover:border-primary hover:text-primary"
        >
          <Home className="h-4 w-4" />
        </Link>
        <span className="font-heading text-base font-semibold tracking-wider text-neutral-100">
          MAISON VAUCHER
        </span>
        <Link
          href="/shop"
          aria-label="Shop collection"
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-outline-subtle text-neutral-200 hover:border-primary hover:text-primary"
        >
          <Store className="h-4 w-4" />
        </Link>
      </div>

      {/* Top Confirmation Card */}
      <section className="mt-4 rounded-sm border border-outline-gold-subtle bg-surface-card p-6 text-center sm:mt-10 sm:p-8">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-outline-gold bg-primary-container text-primary">
          <BadgeCheck className="h-6 w-6" />
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
          ORDER CONFIRMED
        </p>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="mt-2 font-heading text-3xl font-semibold text-neutral-100 focus:outline-none sm:text-4xl"
        >
          Thank You, {firstName}
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-neutral-300">
          Your insured courier dossier has been sent to{" "}
          <strong className="font-semibold text-neutral-100">
            {order.email}
          </strong>
          .
        </p>

        <div className="mt-6 space-y-2.5 border-t border-outline-subtle pt-5 text-xs sm:grid sm:grid-cols-3 sm:gap-4 sm:space-y-0 sm:text-left">
          <div className="flex justify-between sm:block">
            <p className="uppercase tracking-widest text-neutral-400">
              ORDER ID
            </p>
            <p className="font-heading text-sm font-semibold text-primary sm:mt-1">
              {order.id}
            </p>
          </div>
          <div className="flex justify-between sm:block">
            <p className="uppercase tracking-widest text-neutral-400">
              EST. DELIVERY
            </p>
            <p className="font-semibold text-neutral-100 sm:mt-1">
              {estimatedDelivery}
            </p>
          </div>
          <div className="flex justify-between sm:block">
            <p className="uppercase tracking-widest text-neutral-400">
              COURIER
            </p>
            <p className="font-semibold text-neutral-100 sm:mt-1">
              {courierLabel}
            </p>
          </div>
        </div>
      </section>

      {/* Order Summary Card */}
      <section className="mt-6 rounded-sm border border-outline-gold-subtle bg-surface-card p-6">
        <h2 className="font-heading text-xl font-semibold text-neutral-100">
          Order Summary
        </h2>

        <ul className="mt-4 divide-y divide-outline-subtle">
          {order.items.map((item) => (
            <li
              key={item.slug}
              className="flex items-center justify-between gap-4 py-4"
            >
              <div className="flex min-w-0 items-center gap-4">
                <ProductThumb
                  src={item.image}
                  alt={`${item.brand} ${item.name}`}
                  fallbackTitle={item.name}
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-primary">
                    {item.brand}
                  </p>
                  <p className="truncate font-heading text-base font-semibold text-neutral-100">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-neutral-200">
                    {formatINR(item.price * item.qty)}
                    {item.qty > 1 ? ` (Qty: ${item.qty})` : ""}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-2 space-y-2.5 border-t border-outline-subtle pt-4 text-xs">
          {order.discount && order.discount.amount > 0 && (
            <div className="flex justify-between text-success">
              <span>Discount ({order.discount.code})</span>
              <span>−{formatINR(order.discount.amount)}</span>
            </div>
          )}
          <div className="flex justify-between text-neutral-300">
            <span>Shipping</span>
            <span
              className={
                order.shipping === 0
                  ? "font-medium text-success"
                  : "text-neutral-100"
              }
            >
              {order.shipping === 0
                ? "Complimentary"
                : formatINR(order.shipping)}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-baseline justify-between border-t border-outline-subtle pt-4">
          <span className="font-heading text-base font-semibold text-neutral-100">
            {order.paymentType === "cod" ? "Total Due" : "Total Paid"}
          </span>
          <span className="font-heading text-xl font-semibold text-primary">
            {formatINR(order.total)}
          </span>
        </div>
      </section>

      {/* Actions */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button
          href="/shop"
          variant="primary"
          size="lg"
          className="min-h-[44px] w-full"
        >
          CONTINUE SHOPPING
        </Button>
        <Button
          href={`/track-order?order=${encodeURIComponent(order.id)}`}
          variant="outline"
          size="lg"
          className="min-h-[44px] w-full"
        >
          TRACK THIS ORDER
        </Button>
      </div>
      <div className="mt-3 flex justify-center">
        <GstInvoiceButton order={order} />
      </div>
    </div>
  );
}
