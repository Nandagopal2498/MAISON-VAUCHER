"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Store,
  Check,
  Truck,
  Home,
} from "lucide-react";
import {
  formatEstDeliveryShort,
  loadLastOrderFromStorage,
  loadOrdersFromStorage,
  normalizeIndianPhoneLast10,
  OrderRecord,
} from "@/lib/order";
import { mockOrders } from "@/data/orders";
import { formatDateIST, formatINR } from "@/lib/format";
import { ProductThumb } from "@/components/ui/ProductThumb";
import { GstInvoiceButton } from "@/components/checkout/GstInvoiceButton";
import { Button } from "@/components/ui/Button";

type StatusPill = "PLACED" | "AUTHENTICATED" | "IN TRANSIT" | "DELIVERED";

interface TimelineStep {
  title: string;
  subtitle?: string;
  state: "done" | "current" | "upcoming";
}

function deriveTimeline(order: OrderRecord): {
  status: StatusPill;
  steps: TimelineStep[];
} {
  const estShort = formatEstDeliveryShort(order.estDelivery);
  const createdMs = new Date(order.createdAt).getTime();
  const estMs = new Date(order.estDelivery).getTime();
  const nowMs = Date.now();

  let status: StatusPill;
  if (order.fixedStatus) {
    status = order.fixedStatus;
  } else if (nowMs >= estMs) {
    status = "DELIVERED";
  } else if (nowMs >= createdMs + 24 * 60 * 60 * 1000) {
    status = "IN TRANSIT";
  } else if (nowMs >= createdMs + 4 * 60 * 60 * 1000) {
    status = "AUTHENTICATED";
  } else {
    status = "PLACED";
  }

  const placedTime = formatDateIST(order.createdAt);
  const authTime = formatDateIST(
    new Date(createdMs + 4 * 60 * 60 * 1000).toISOString()
  );
  const dispatchTime = formatDateIST(
    new Date(createdMs + 24 * 60 * 60 * 1000).toISOString()
  );

  const steps: TimelineStep[] = [
    {
      title: "Order Placed",
      subtitle: placedTime,
      state: status === "PLACED" ? "current" : "done",
    },
    {
      title: "Authenticated",
      subtitle: status === "PLACED" ? undefined : authTime,
      state:
        status === "PLACED"
          ? "upcoming"
          : status === "AUTHENTICATED"
          ? "current"
          : "done",
    },
    {
      title: "Armored Dispatch",
      subtitle:
        status === "PLACED" || status === "AUTHENTICATED"
          ? undefined
          : `${dispatchTime.split(",")[0]} · Mumbai Vault Hub`,
      state:
        status === "PLACED" || status === "AUTHENTICATED"
          ? "upcoming"
          : status === "IN TRANSIT"
          ? "current"
          : "done",
    },
    {
      title: "Signature Delivery",
      subtitle:
        status === "DELIVERED"
          ? `Delivered on ${estShort}`
          : `Est. ${estShort}`,
      state: status === "DELIVERED" ? "done" : "upcoming",
    },
  ];

  return { status, steps };
}

export function TrackOrderClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialOrder = searchParams.get("order") || "";

  const [orderId, setOrderId] = useState(initialOrder);
  const [phone, setPhone] = useState("");
  const [idError, setIdError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [matchedOrder, setMatchedOrder] = useState<OrderRecord | null>(null);

  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!isLocked) return;
    const timer = setTimeout(() => {
      setIsLocked(false);
      setFailedAttempts(0);
    }, 30000);
    return () => clearTimeout(timer);
  }, [isLocked]);

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/shop");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (checking || isLocked) return;

    const cleanId = orderId.trim().toUpperCase();
    const cleanPhone10 = normalizeIndianPhoneLast10(phone);

    let hasErr = false;
    if (!/^MV-\d{4}-\d{5}$/.test(cleanId)) {
      setIdError("Enter an order ID like MV-2026-84921");
      hasErr = true;
    } else {
      setIdError(null);
    }

    if (!/^\d{10}$/.test(cleanPhone10)) {
      setPhoneError("Enter a 10-digit phone number");
      hasErr = true;
    } else {
      setPhoneError(null);
    }

    if (hasErr) return;

    setChecking(true);
    setLookupError(null);
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Lookup order: mv-orders -> mv-last-order -> mockOrders
    const storedList = loadOrdersFromStorage();
    const lastOrder = loadLastOrderFromStorage();
    const pool: OrderRecord[] = [
      ...storedList,
      ...(lastOrder ? [lastOrder] : []),
      ...mockOrders,
    ];

    const found = pool.find(
      (o) =>
        o.id.toUpperCase() === cleanId &&
        normalizeIndianPhoneLast10(o.phone) === cleanPhone10
    );

    setChecking(false);

    if (!found) {
      const nextAttempts = failedAttempts + 1;
      setFailedAttempts(nextAttempts);
      setMatchedOrder(null);
      if (nextAttempts >= 5) {
        setIsLocked(true);
        setLookupError(
          "Too many failed attempts. Please wait 30 seconds before trying again."
        );
      } else {
        setLookupError("We couldn't find an order with these details.");
      }
      return;
    }

    setFailedAttempts(0);
    setMatchedOrder(found);
    setTimeout(() => {
      resultsHeadingRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      resultsHeadingRef.current?.focus();
    }, 50);
  };

  const derived = matchedOrder ? deriveTimeline(matchedOrder) : null;

  return (
    <div className="mx-auto max-w-2xl px-4 pb-16 sm:px-6">
      {/* Mobile Header */}
      <div className="mb-6 flex items-center justify-between border-b border-outline-subtle py-3 md:hidden">
        <button
          type="button"
          onClick={handleBack}
          aria-label="Go back"
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-outline-subtle text-neutral-200 hover:border-primary hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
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

      {/* Title */}
      <div className="mt-4 mb-8 sm:mt-10">
        <h1 className="font-heading text-3xl font-semibold text-neutral-100 sm:text-4xl">
          Track Order
        </h1>
        <p className="mt-2 text-sm text-neutral-300">
          Enter your guest order ID and phone number.
        </p>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-sm border border-outline-gold-subtle bg-surface-card p-6"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="track-order-id"
              className="text-[11px] font-semibold uppercase tracking-widest text-neutral-300"
            >
              ORDER ID
            </label>
            <input
              id="track-order-id"
              type="text"
              placeholder="MV-2026-84921"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              aria-invalid={Boolean(idError)}
              aria-describedby={idError ? "track-id-error" : undefined}
              className="min-h-[44px] w-full rounded-sm border border-outline-subtle bg-surface-elevated px-3.5 py-2.5 text-base text-neutral-100 placeholder:text-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm"
            />
            {idError && (
              <p id="track-id-error" role="alert" className="text-xs text-error">
                {idError}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="track-phone"
              className="text-[11px] font-semibold uppercase tracking-widest text-neutral-300"
            >
              PHONE NUMBER
            </label>
            <input
              id="track-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+91 98201 44510"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(phoneError)}
              aria-describedby={phoneError ? "track-phone-error" : undefined}
              className="min-h-[44px] w-full rounded-sm border border-outline-subtle bg-surface-elevated px-3.5 py-2.5 text-base text-neutral-100 placeholder:text-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm"
            />
            {phoneError && (
              <p
                id="track-phone-error"
                role="alert"
                className="text-xs text-error"
              >
                {phoneError}
              </p>
            )}
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={checking || isLocked}
          className="min-h-[44px] w-full"
        >
          {checking ? "CHECKING…" : "TRACK SHIPMENT"}
        </Button>

        {lookupError && (
          <p role="alert" aria-live="polite" className="text-xs text-error">
            {lookupError}
          </p>
        )}
      </form>

      {/* Results */}
      {matchedOrder && derived && (
        <div className="mt-8 space-y-6">
          {/* Status & Timeline Card */}
          <section className="rounded-sm border border-outline-gold-subtle bg-surface-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-subtle pb-4">
              <h2
                ref={resultsHeadingRef}
                tabIndex={-1}
                className="font-heading text-lg font-semibold tracking-wider text-primary focus:outline-none"
              >
                {matchedOrder.id}
              </h2>
              <span className="rounded-sm border border-outline-gold bg-primary-container/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary">
                {derived.status}
              </span>
            </div>

            <ol className="mt-6 space-y-6">
              {derived.steps.map((step, idx) => {
                const isLast = idx === derived.steps.length - 1;
                return (
                  <li
                    key={step.title}
                    aria-current={step.state === "current" ? "step" : undefined}
                    className="relative flex items-start gap-4"
                  >
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute left-3.5 top-8 h-[calc(100%-0.5rem)] w-px bg-outline-subtle"
                      />
                    )}

                    <span
                      aria-hidden="true"
                      className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                        step.state === "done"
                          ? "border-primary bg-primary text-surface"
                          : step.state === "current"
                          ? "border-primary bg-primary-container text-primary"
                          : "border-outline-subtle bg-surface-elevated text-outline"
                      }`}
                    >
                      {step.state === "done" ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : step.state === "current" ? (
                        <Truck className="h-3.5 w-3.5" />
                      ) : (
                        <Home className="h-3.5 w-3.5" />
                      )}
                    </span>

                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          step.state === "upcoming"
                            ? "text-neutral-400"
                            : step.state === "current"
                            ? "text-primary"
                            : "text-neutral-100"
                        }`}
                      >
                        {step.title}
                      </p>
                      {step.subtitle && (
                        <p className="mt-0.5 text-xs text-neutral-400">
                          {step.subtitle}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Shipment Contents Card */}
          <section className="rounded-sm border border-outline-gold-subtle bg-surface-card p-6">
            <h2 className="font-heading text-xl font-semibold text-neutral-100">
              Shipment Contents
            </h2>

            <ul className="mt-4 divide-y divide-outline-subtle">
              {matchedOrder.items.map((item) => (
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
                    </div>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-neutral-100">
                    {formatINR(item.price * item.qty)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-2 flex items-baseline justify-between border-t border-outline-subtle pt-4">
              <span className="text-xs text-neutral-300">Insured Value</span>
              <span className="font-heading text-lg font-semibold text-primary">
                {formatINR(matchedOrder.total)}
              </span>
            </div>
            <div className="mt-4 flex justify-end border-t border-outline-subtle pt-4">
              <GstInvoiceButton order={matchedOrder} />
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
