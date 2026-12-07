"use client";

import React from "react";
import { FormField } from "@/components/checkout/FormField";

export type PaymentMethod = "card" | "upi" | "cod";

interface PaymentTabsProps {
  method: PaymentMethod;
  onMethodChange: (method: PaymentMethod) => void;
  isCodEligible: boolean;
  cardNumber: string;
  onCardNumberChange: (val: string) => void;
  cardExpiry: string;
  onCardExpiryChange: (val: string) => void;
  cardCvv: string;
  onCardCvvChange: (val: string) => void;
  upiId: string;
  onUpiIdChange: (val: string) => void;
  errors: {
    cardNumber?: string;
    cardExpiry?: string;
    cardCvv?: string;
    upiId?: string;
  };
  onBlurField: (field: "cardNumber" | "cardExpiry" | "cardCvv" | "upiId") => void;
}

const tabs: Array<{ id: PaymentMethod; label: string }> = [
  { id: "card", label: "CARD" },
  { id: "upi", label: "UPI" },
  { id: "cod", label: "CASH ON DELIVERY" },
];

export function PaymentTabs({
  method,
  onMethodChange,
  isCodEligible,
  cardNumber,
  onCardNumberChange,
  cardExpiry,
  onCardExpiryChange,
  cardCvv,
  onCardCvvChange,
  upiId,
  onUpiIdChange,
  errors,
  onBlurField,
}: PaymentTabsProps) {
  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = tabs[(idx + 1) % tabs.length];
      if (next.id === "cod" && !isCodEligible) {
        onMethodChange(tabs[(idx + 2) % tabs.length].id);
      } else {
        onMethodChange(next.id);
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
      if (prev.id === "cod" && !isCodEligible) {
        onMethodChange(tabs[(idx - 2 + tabs.length) % tabs.length].id);
      } else {
        onMethodChange(prev.id);
      }
    }
  };

  return (
    <div className="space-y-5">
      <div
        role="tablist"
        aria-label="Payment Method"
        className="grid grid-cols-3 gap-2"
      >
        {tabs.map((tab, idx) => {
          const disabled = tab.id === "cod" && !isCodEligible;
          const active = method === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              disabled={disabled}
              tabIndex={active ? 0 : -1}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              onClick={() => !disabled && onMethodChange(tab.id)}
              className={`rounded-sm border px-3 py-2.5 text-[11px] font-semibold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                disabled
                  ? "cursor-not-allowed border-outline-subtle bg-surface text-outline opacity-50"
                  : active
                  ? "border-primary bg-primary-container/60 text-primary"
                  : "border-outline-subtle bg-surface-elevated text-neutral-300 hover:border-outline-gold hover:text-neutral-100"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {!isCodEligible && (
        <p className="text-xs text-warning">
          Cash on Delivery is unavailable for orders above ₹2,00,000.
        </p>
      )}

      {method === "card" && (
        <div role="tabpanel" className="space-y-4">
          <FormField
            id="card-number"
            name="cardNumber"
            label="Card Number"
            type="text"
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder="4532 •••• •••• 8891"
            maxLength={19}
            value={cardNumber}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "").slice(0, 16);
              const formatted = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
              onCardNumberChange(formatted);
            }}
            onBlur={() => onBlurField("cardNumber")}
            error={errors.cardNumber}
          />
          <div className="grid grid-cols-2 gap-4">
            <FormField
              id="card-expiry"
              name="cardExpiry"
              label="Expiry (MM/YY)"
              type="text"
              inputMode="numeric"
              autoComplete="cc-exp"
              placeholder="08/29"
              maxLength={5}
              value={cardExpiry}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
                const formatted =
                  digits.length > 2
                    ? `${digits.slice(0, 2)}/${digits.slice(2)}`
                    : digits;
                onCardExpiryChange(formatted);
              }}
              onBlur={() => onBlurField("cardExpiry")}
              error={errors.cardExpiry}
            />
            <FormField
              id="card-cvv"
              name="cardCvv"
              label="CVV"
              type="password"
              inputMode="numeric"
              autoComplete="cc-csc"
              placeholder="•••"
              maxLength={3}
              value={cardCvv}
              onChange={(e) =>
                onCardCvvChange(e.target.value.replace(/\D/g, "").slice(0, 3))
              }
              onBlur={() => onBlurField("cardCvv")}
              error={errors.cardCvv}
            />
          </div>
        </div>
      )}

      {method === "upi" && (
        <div role="tabpanel">
          <FormField
            id="upi-id"
            name="upiId"
            label="UPI ID"
            type="text"
            placeholder="name@bank"
            value={upiId}
            onChange={(e) => onUpiIdChange(e.target.value)}
            onBlur={() => onBlurField("upiId")}
            error={errors.upiId}
          />
        </div>
      )}

      {method === "cod" && (
        <div
          role="tabpanel"
          className="rounded-sm border border-outline-subtle bg-surface-elevated p-4 text-xs leading-relaxed text-neutral-300"
        >
          Pay in cash or verified UPI upon armored courier handover. Signature
          and government ID verification required at delivery.
        </div>
      )}
    </div>
  );
}
