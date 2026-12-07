"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { products } from "@/data/products";
import {
  calculatePricing,
  CHECKOUT_DRAFT_KEY,
  DeliveryMethod,
  isSameDayPinEligible,
} from "@/lib/cart";
import { SAME_DAY_CITIES_TEXT, WHITE_GLOVE_FEE } from "@/lib/constants";
import {
  computeEstDeliveryISO,
  generateOrderReference,
  OrderRecord,
  saveOrderToStorage,
} from "@/lib/order";
import { formatINR } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/checkout/FormField";
import { DeliveryOption } from "@/components/checkout/DeliveryOption";
import { PaymentTabs, PaymentMethod } from "@/components/checkout/PaymentTabs";

type FieldName =
  | "fullName"
  | "phone"
  | "email"
  | "address"
  | "city"
  | "pinCode"
  | "panNumber"
  | "cardNumber"
  | "cardExpiry"
  | "cardCvv"
  | "upiId";

type FormErrors = Partial<Record<FieldName, string>>;

function luhnCheck(digits: string): boolean {
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

function isExpiryValid(mmYy: string): boolean {
  const match = /^(\d{2})\/(\d{2})$/.exec(mmYy);
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  return year > currentYear || (year === currentYear && month >= currentMonth);
}

function loadDraft(): Partial<Record<string, string>> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(CHECKOUT_DRAFT_KEY);
    return raw ? (JSON.parse(raw) as Partial<Record<string, string>>) : {};
  } catch {
    return {};
  }
}

export function CheckoutForm() {
  const router = useRouter();
  const { items, isHydrated, promoCode, clearCart } = useCart();

  // Contact & Address (drafted in sessionStorage)
  const [fullName, setFullName] = useState(() => loadDraft().fullName ?? "");
  const [phone, setPhone] = useState(() => loadDraft().phone ?? "");
  const [email, setEmail] = useState(() => loadDraft().email ?? "");
  const [address, setAddress] = useState(() => loadDraft().address ?? "");
  const [city, setCity] = useState(() => loadDraft().city ?? "");
  const [pinCode, setPinCode] = useState(() => loadDraft().pinCode ?? "");

  // Delivery & Payment
  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>("armored");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");

  // Payment & PAN fields (never persisted)
  const [panNumber, setPanNumber] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [upiId, setUpiId] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [outOfStockNames, setOutOfStockNames] = useState<string[]>([]);
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(true);

  const formRef = useRef<HTMLFormElement>(null);

  const whiteGloveAllowed = isSameDayPinEligible(pinCode);
  const effectiveDeliveryMethod: DeliveryMethod =
    deliveryMethod === "white-glove" && !whiteGloveAllowed
      ? "armored"
      : deliveryMethod;

  const {
    lines,
    hasUnavailableItems,
    subtotal,
    discount,
    deliveryFee,
    total,
    isCodEligible,
  } = calculatePricing(items, products, promoCode, effectiveDeliveryMethod);

  const requiresPan = total > 200000;
  const effectivePaymentMethod: PaymentMethod =
    paymentMethod === "cod" && !isCodEligible ? "card" : paymentMethod;

  // Redirect if cart is empty
  useEffect(() => {
    if (isHydrated && (items.length === 0 || hasUnavailableItems)) {
      router.replace("/cart");
    }
  }, [isHydrated, items.length, hasUnavailableItems, router]);

  // Save draft contact & address to sessionStorage
  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        CHECKOUT_DRAFT_KEY,
        JSON.stringify({ fullName, phone, email, address, city, pinCode })
      );
    } catch {
      // Ignore storage errors
    }
  }, [fullName, phone, email, address, city, pinCode]);

  const validateField = (field: FieldName): string | undefined => {
    switch (field) {
      case "fullName":
        return fullName.trim().length >= 2
          ? undefined
          : "Please enter your full name.";
      case "phone":
        return /^[6-9]\d{9}$/.test(phone)
          ? undefined
          : "Enter a valid 10-digit Indian mobile number starting with 6–9.";
      case "email":
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
          ? undefined
          : "Please enter a valid email address.";
      case "address":
        return address.trim().length >= 5
          ? undefined
          : "Please enter your complete street address.";
      case "city":
        return city.trim().length >= 2
          ? undefined
          : "Please enter your city.";
      case "pinCode":
        return /^[1-9]\d{5}$/.test(pinCode)
          ? undefined
          : "Enter a valid 6-digit PIN code (cannot start with 0).";
      case "panNumber":
        if (!requiresPan) return undefined;
        return /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(panNumber.trim().toUpperCase())
          ? undefined
          : "Enter a valid 10-character PAN (e.g. ABCDE1234F).";
      case "cardNumber": {
        if (paymentMethod !== "card") return undefined;
        const digits = cardNumber.replace(/\s/g, "");
        if (digits.length !== 16 || !luhnCheck(digits)) {
          return "Enter a valid 16-digit card number.";
        }
        return undefined;
      }
      case "cardExpiry":
        if (paymentMethod !== "card") return undefined;
        return isExpiryValid(cardExpiry)
          ? undefined
          : "Enter a valid future expiry (MM/YY).";
      case "cardCvv":
        if (paymentMethod !== "card") return undefined;
        return /^\d{3}$/.test(cardCvv)
          ? undefined
          : "Enter a valid 3-digit CVV.";
      case "upiId":
        if (paymentMethod !== "upi") return undefined;
        return /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(upiId.trim())
          ? undefined
          : "Enter a valid UPI ID (e.g. name@bank).";
      default:
        return undefined;
    }
  };

  const handleBlur = (field: FieldName) => {
    const err = validateField(field);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitAttempted(true);

    const fieldsToCheck: FieldName[] = [
      "fullName",
      "phone",
      "email",
      "address",
      "city",
      "pinCode",
      ...(requiresPan ? (["panNumber"] as FieldName[]) : []),
      ...(paymentMethod === "card"
        ? (["cardNumber", "cardExpiry", "cardCvv"] as FieldName[])
        : paymentMethod === "upi"
        ? (["upiId"] as FieldName[])
        : []),
    ];

    const nextErrors: FormErrors = {};
    for (const f of fieldsToCheck) {
      const err = validateField(f);
      if (err) nextErrors[f] = err;
    }

    setErrors(nextErrors);

    const invalidKeys = Object.keys(nextErrors) as FieldName[];
    if (invalidKeys.length > 0) {
      const firstIdMap: Record<FieldName, string> = {
        fullName: "full-name",
        phone: "phone-number",
        email: "email-address",
        address: "street-address",
        city: "city",
        pinCode: "pin-code",
        panNumber: "pan-number",
        cardNumber: "card-number",
        cardExpiry: "card-expiry",
        cardCvv: "card-cvv",
        upiId: "upi-id",
      };
      const el = document.getElementById(firstIdMap[invalidKeys[0]]);
      el?.focus();
      return;
    }

    setSubmitting(true);
    setOutOfStockNames([]);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Re-check stock for every cart item against product data
    const unavailable = items
      .map((ci) => {
        const p = products.find((prod) => prod.id === ci.productId);
        if (!p || !p.inStock) {
          return p ? `${p.brand} ${p.name}` : ci.productId;
        }
        return null;
      })
      .filter((n): n is string => n !== null);

    if (unavailable.length > 0) {
      setOutOfStockNames(unavailable);
      setSubmitting(false);
      return;
    }

    const createdAt = new Date().toISOString();
    const orderPayload: OrderRecord = {
      id: generateOrderReference(),
      createdAt,
      name: fullName.trim(),
      email: email.trim(),
      phone: `+91 ${phone}`,
      address: `${address.trim()}, ${city.trim()} ${pinCode.trim()}`,
      deliveryMethod: effectiveDeliveryMethod,
      items: lines
        .filter((l) => l.available && l.product)
        .map((l) => ({
          slug: l.product!.slug,
          brand: l.product!.brand,
          name: l.product!.name,
          price: l.product!.price,
          qty: l.quantity,
          image: l.product!.images[0],
          caseSize: `${l.product!.caseSize} mm`,
          colour: l.product!.specs.dialColor,
        })),
      subtotal,
      ...(discount > 0 && promoCode
        ? { discount: { code: promoCode, amount: discount } }
        : {}),
      shipping: deliveryFee,
      total,
      estDelivery: computeEstDeliveryISO(createdAt, effectiveDeliveryMethod),
      paymentType: effectivePaymentMethod,
      cardLast4:
        effectivePaymentMethod === "card"
          ? cardNumber.replace(/\s/g, "").slice(-4)
          : undefined,
    };

    saveOrderToStorage(orderPayload);

    try {
      window.sessionStorage.removeItem(CHECKOUT_DRAFT_KEY);
    } catch {
      // Ignore storage errors
    }

    // Clear sensitive payment fields immediately
    setCardNumber("");
    setCardExpiry("");
    setCardCvv("");
    setUpiId("");

    clearCart();
    router.replace("/order-confirmation");
  };

  if (!isHydrated || items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-neutral-400">
        Preparing guest checkout...
      </div>
    );
  }

  const errorList = Object.values(errors).filter(Boolean) as string[];

  const summaryBlock = (
    <div className="rounded-sm border border-outline-subtle bg-surface-card p-6">
      <h2 className="mb-5 font-heading text-xl font-semibold text-neutral-100">
        Order Summary
      </h2>

      <ul className="divide-y divide-outline-subtle">
        {lines.map(({ productId, product, quantity, lineTotal }) => {
          if (!product) return null;
          return (
            <li
              key={productId}
              className="flex items-center justify-between gap-3 py-3"
            >
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm border border-outline-subtle bg-surface-elevated">
                  <SafeImage
                    src={product.images[0]}
                    alt={`${product.brand} ${product.name}`}
                    fallbackTitle={product.name}
                    fill
                    sizes="48px"
                    className="object-contain p-1"
                  />
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-widest text-primary">
                    {product.brand}
                  </p>
                  <p className="text-xs font-medium text-neutral-100">
                    {product.name} × {quantity}
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-neutral-100">
                {formatINR(lineTotal)}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 space-y-2.5 border-t border-outline-subtle pt-4 text-xs">
        <div className="flex justify-between text-neutral-400">
          <span>Subtotal</span>
          <span className="text-neutral-100">{formatINR(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-success">
            <span>Privilege Discount ({promoCode})</span>
            <span>−{formatINR(discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-neutral-400">
          <span>Delivery</span>
          <span className="font-medium text-primary">
            {deliveryFee === 0 ? "Complimentary" : formatINR(deliveryFee)}
          </span>
        </div>
      </div>

      <div
        aria-live="polite"
        className="mt-4 flex items-baseline justify-between border-t border-outline-subtle pt-4"
      >
        <span className="text-sm font-semibold text-neutral-100">
          Total (Incl. GST)
        </span>
        <span className="font-heading text-2xl font-semibold text-primary">
          {formatINR(total)}
        </span>
      </div>

      <Button
        type="submit"
        form="guest-checkout-form"
        variant="primary"
        size="lg"
        disabled={submitting}
        aria-live="polite"
        className="mt-6 w-full"
      >
        {submitting ? "PLACING ORDER..." : "PLACE ORDER"}
      </Button>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-outline-subtle pb-6">
        <h1 className="font-heading text-3xl font-semibold text-neutral-100 sm:text-4xl">
          Guest Acquisition
        </h1>
        <p className="mt-2 text-sm text-neutral-400">
          Complete your order directly. No account or registration required.
        </p>
      </div>

      {/* Out-of-stock re-check notice */}
      {outOfStockNames.length > 0 && (
        <div
          role="alert"
          className="mb-6 rounded-sm border border-error bg-error-container p-4 text-xs text-error"
        >
          <p className="font-semibold">
            The following timepiece(s) are no longer in stock:{" "}
            {outOfStockNames.join(", ")}.
          </p>
          <a
            href="/cart"
            className="mt-2 inline-block font-medium text-primary underline underline-offset-4"
          >
            Return to Bag to update your cart →
          </a>
        </div>
      )}

      {/* Mobile Summary (first on mobile) */}
      <div className="mb-6 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileSummaryOpen((o) => !o)}
          className="flex w-full items-center justify-between rounded-sm border border-outline-subtle bg-surface-card px-4 py-3 text-xs font-medium text-neutral-100"
        >
          <span className="flex items-center gap-2 text-primary">
            {mobileSummaryOpen ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
            {mobileSummaryOpen ? "Hide order summary" : "Show order summary"}
          </span>
          <span className="font-semibold text-primary">{formatINR(total)}</span>
        </button>
        {mobileSummaryOpen && <div className="mt-3">{summaryBlock}</div>}
      </div>

      {/* Error Summary */}
      {submitAttempted && errorList.length > 0 && (
        <div
          role="alert"
          aria-live="assertive"
          className="mb-6 rounded-sm border border-error bg-error-container p-4 text-xs text-error"
        >
          <p className="font-semibold uppercase tracking-wider">
            Please review the following fields:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-4">
            {errorList.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <form
          id="guest-checkout-form"
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 lg:col-span-7"
        >
          {/* 1. Contact Details */}
          <section className="space-y-5 rounded-sm border border-outline-subtle bg-surface-card p-6">
            <h2 className="font-heading text-lg font-semibold text-neutral-100">
              1. Contact Details
            </h2>
            <FormField
              id="full-name"
              name="fullName"
              label="Full Name"
              type="text"
              autoComplete="name"
              placeholder="Aarav Singhania"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              onBlur={() => handleBlur("fullName")}
              error={errors.fullName}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="phone-number"
                  className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400"
                >
                  Phone Number
                </label>
                <div className="flex items-center rounded-sm border border-outline-subtle bg-surface-elevated focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
                  <span className="border-r border-outline-subtle px-3 py-2.5 text-sm text-neutral-400">
                    +91
                  </span>
                  <input
                    id="phone-number"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="98201 44510"
                    maxLength={10}
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    onBlur={() => handleBlur("phone")}
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full bg-transparent px-3 py-2.5 text-sm text-neutral-100 placeholder:text-outline focus:outline-none"
                  />
                </div>
                {errors.phone && (
                  <p role="alert" className="text-xs text-error">
                    {errors.phone}
                  </p>
                )}
              </div>

              <FormField
                id="email-address"
                name="email"
                label="Email Address"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="aarav@domain.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => handleBlur("email")}
                error={errors.email}
              />
            </div>

            {requiresPan && (
              <div className="space-y-1.5">
                <FormField
                  id="pan-number"
                  name="panNumber"
                  label="PAN Card Number (Required above ₹2,00,000)"
                  type="text"
                  placeholder="ABCDE1234F"
                  maxLength={10}
                  value={panNumber}
                  onChange={(e) =>
                    setPanNumber(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))
                  }
                  onBlur={() => handleBlur("panNumber")}
                  error={errors.panNumber}
                />
                <p className="text-[11px] text-neutral-400">
                  Mandated under Indian Income Tax Rule 114B for acquisitions exceeding ₹2,00,000. Never stored.
                </p>
              </div>
            )}
          </section>

          {/* 2. Insured Delivery Address */}
          <section className="space-y-5 rounded-sm border border-outline-subtle bg-surface-card p-6">
            <h2 className="font-heading text-lg font-semibold text-neutral-100">
              2. Insured Delivery Address
            </h2>
            <FormField
              id="street-address"
              name="address"
              label="Street Address & Residence"
              type="text"
              autoComplete="street-address"
              placeholder="14B Altamount Road, Cumballa Hill"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              onBlur={() => handleBlur("address")}
              error={errors.address}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                id="city"
                name="city"
                label="City"
                type="text"
                autoComplete="address-level2"
                placeholder="Mumbai"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onBlur={() => handleBlur("city")}
                error={errors.city}
              />
              <FormField
                id="pin-code"
                name="pinCode"
                label="PIN Code"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                placeholder="400026"
                maxLength={6}
                value={pinCode}
                onChange={(e) =>
                  setPinCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                onBlur={() => handleBlur("pinCode")}
                error={errors.pinCode}
              />
            </div>
          </section>

          {/* 3. Delivery Method */}
          <section className="space-y-4 rounded-sm border border-outline-subtle bg-surface-card p-6">
            <h2 className="font-heading text-lg font-semibold text-neutral-100">
              3. Delivery Method
            </h2>
            <div role="radiogroup" aria-label="Delivery Method" className="space-y-3">
              <DeliveryOption
                id="delivery-armored"
                name="deliveryMethod"
                value="armored"
                checked={effectiveDeliveryMethod === "armored"}
                title="Armored Courier (2–4 Business Days)"
                subtitle="Full transit insurance & signature verification"
                priceLabel="FREE"
                onSelect={() => setDeliveryMethod("armored")}
              />
              <DeliveryOption
                id="delivery-white-glove"
                name="deliveryMethod"
                value="white-glove"
                checked={effectiveDeliveryMethod === "white-glove"}
                disabled={!whiteGloveAllowed}
                title="Same-Day White-Glove Salon Handover"
                subtitle={SAME_DAY_CITIES_TEXT}
                priceLabel={formatINR(WHITE_GLOVE_FEE)}
                disabledNote={`Available in ${SAME_DAY_CITIES_TEXT} only`}
                onSelect={() =>
                  whiteGloveAllowed && setDeliveryMethod("white-glove")
                }
              />
            </div>
          </section>

          {/* 4. Payment Method */}
          <section className="space-y-4 rounded-sm border border-outline-subtle bg-surface-card p-6">
            <h2 className="font-heading text-lg font-semibold text-neutral-100">
              4. Payment Method
            </h2>
            <PaymentTabs
              method={effectivePaymentMethod}
              onMethodChange={setPaymentMethod}
              isCodEligible={isCodEligible}
              cardNumber={cardNumber}
              onCardNumberChange={setCardNumber}
              cardExpiry={cardExpiry}
              onCardExpiryChange={setCardExpiry}
              cardCvv={cardCvv}
              onCardCvvChange={setCardCvv}
              upiId={upiId}
              onUpiIdChange={setUpiId}
              errors={errors}
              onBlurField={handleBlur}
            />
          </section>

          {/* Mobile Full Summary above Place Order */}
          <div className="lg:hidden">{summaryBlock}</div>
        </form>

        {/* Desktop Sticky Summary */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-8">{summaryBlock}</div>
        </div>
      </div>
    </div>
  );
}
