"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { WARRANTY_YEARS } from "@/lib/constants";
import { salons, CONCIERGE_CONTACT } from "@/data/salons";
import {
  Mail,
  Phone,
  MessageCircle,
  Camera,
  Globe,
  Share2,
  Lock,
  ShieldCheck,
  CreditCard,
  Smartphone,
  Percent,
  Banknote,
  ArrowUp,
} from "lucide-react";

const paymentMethods = [
  { label: "VISA / CARDS", icon: CreditCard },
  { label: "UPI", icon: Smartphone },
  { label: "EMI", icon: Percent },
  { label: "ARMORED COD", icon: Banknote },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setNewsletterError("Please enter a valid email address.");
      return;
    }
    setNewsletterError("");
    setSubscribed(true);
    setEmail("");
  };

  const mumbaiSalon = salons.find((s) => s.id === "mumbai") ?? salons[0];
  const genevaSalon = salons.find((s) => s.id === "geneva") ?? salons[1];

  return (
    <footer className="border-t border-outline-subtle bg-surface-card text-neutral-200">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Brand & Contact */}
        <div className="space-y-4 lg:col-span-4">
          <Logo variant="footer" />
          <p className="text-sm leading-relaxed text-neutral-300">
            {genevaSalon?.address} &amp; {mumbaiSalon?.address}. Independent
            horological curation with insured global delivery.
          </p>

          <div className="space-y-2 pt-1 text-sm text-neutral-200">
            <a
              href={`mailto:${CONCIERGE_CONTACT.email}`}
              className="flex items-center gap-2 transition-colors hover:text-primary"
            >
              <Mail className="h-4 w-4 text-primary" />
              {CONCIERGE_CONTACT.email}
            </a>
            <a
              href={CONCIERGE_CONTACT.phoneHref}
              className="flex items-center gap-2 transition-colors hover:text-primary"
            >
              <Phone className="h-4 w-4 text-primary" />
              {CONCIERGE_CONTACT.phone}
            </a>
            <a
              href={CONCIERGE_CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-primary"
            >
              <MessageCircle className="h-4 w-4 text-primary" />
              WhatsApp Concierge
            </a>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <a
              href={CONCIERGE_CONTACT.instagramHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Maison Vaucher on Instagram"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-outline-subtle p-2 text-neutral-300 transition-colors hover:border-outline-gold hover:text-primary"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href={CONCIERGE_CONTACT.journalHref}
              aria-label="About Maison Vaucher"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-outline-subtle p-2 text-neutral-300 transition-colors hover:border-outline-gold hover:text-primary"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={CONCIERGE_CONTACT.conciergeHref}
              aria-label="Collector Concierge"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-outline-subtle p-2 text-neutral-300 transition-colors hover:border-outline-gold hover:text-primary"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Boutique */}
        <div className="lg:col-span-2">
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary">
            Boutique
          </h3>
          <ul className="space-y-3 text-sm text-neutral-200">
            <li>
              <Link href="/shop" className="transition-colors hover:text-primary">
                All Watches
              </Link>
            </li>
            <li>
              <Link
                href="/brands"
                className="transition-colors hover:text-primary"
              >
                Maisons
              </Link>
            </li>
            <li>
              <Link
                href="/shop?sort=newest"
                className="transition-colors hover:text-primary"
              >
                New Arrivals
              </Link>
            </li>
            <li>
              <Link href="/cart" className="transition-colors hover:text-primary">
                Shopping Bag
              </Link>
            </li>
          </ul>
        </div>

        {/* Client Care */}
        <div className="lg:col-span-3">
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary">
            Client Care
          </h3>
          <ul className="space-y-3 text-sm text-neutral-200">
            <li>
              <Link href="/track-order" className="transition-colors hover:text-primary">
                Track Order
              </Link>
            </li>
            <li>
              <Link
                href="/shipping"
                className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Shipping &amp; Returns
              </Link>
            </li>
            <li>
              <Link
                href="/warranty"
                className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {WARRANTY_YEARS}-Year Warranty
              </Link>
            </li>
            <li>
              <Link
                href="/faq"
                className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                FAQ
              </Link>
            </li>
          </ul>
        </div>

        {/* Maison & Newsletter */}
        <div className="space-y-5 lg:col-span-3">
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary">
              Maison
            </h3>
            <ul className="space-y-3 text-sm text-neutral-200">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-primary"
                >
                  About Maison Vaucher
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-primary"
                >
                  Private Salon Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/provenance"
                  className="transition-colors hover:text-primary"
                >
                  Authentication &amp; Provenance
                </Link>
              </li>
              <li>
                <Link
                  href="/concierge"
                  className="transition-colors hover:text-primary"
                >
                  Collector Concierge
                </Link>
              </li>
            </ul>
          </div>

          <div className="border-t border-outline-subtle pt-4">
            <label
              htmlFor="footer-newsletter-email"
              className="mb-2 block text-xs font-semibold uppercase tracking-widest text-primary"
            >
              Private Dispatch
            </label>
            {subscribed ? (
              <p className="text-sm text-success" role="status">
                Subscribed to vault releases.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <div className="flex gap-2">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (newsletterError) setNewsletterError("");
                    }}
                    placeholder="Email for new arrivals"
                    className="w-full rounded-sm border border-outline-subtle bg-surface px-3 py-2 text-xs text-neutral-100 placeholder:text-neutral-400 focus:border-primary focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-sm border border-outline-gold px-3.5 py-2 text-xs font-medium uppercase tracking-wider text-primary transition-colors hover:bg-primary-container"
                  >
                    Join
                  </button>
                </div>
                {newsletterError ? (
                  <p className="text-xs text-error" role="alert">
                    {newsletterError}
                  </p>
                ) : null}
                <p className="text-[11px] leading-relaxed text-neutral-400">
                  By subscribing, you agree to our{" "}
                  <Link
                    href="/legal/privacy-policy"
                    className="underline underline-offset-2 hover:text-primary"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Payment & Security Bar */}
      <div className="border-t border-outline-subtle bg-surface/50 py-4">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-200">
              <Lock className="h-3.5 w-3.5 text-primary" />
              256-Bit SSL Secure Checkout
            </span>
            <span className="text-outline">•</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-200">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              Insured Dispatch
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <span
                  key={method.label}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-outline-subtle bg-surface-elevated px-2.5 py-1 text-[10px] font-semibold tracking-wider text-neutral-200"
                >
                  <Icon className="h-3 w-3 text-primary" />
                  {method.label}
                </span>
              );
            })}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1 rounded-sm border border-outline-gold px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary transition-colors hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowUp className="h-3 w-3" />
              Back to Top
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-outline-subtle py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-neutral-300 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 Maison Vaucher Genève. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/legal/privacy-policy" className="transition-colors hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="/legal/terms" className="transition-colors hover:text-primary">
              Terms
            </Link>
            <Link href="/warranty" className="transition-colors hover:text-primary">
              Warranty
            </Link>
            <span className="text-neutral-400">
              Guest Checkout · No Account Required
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
