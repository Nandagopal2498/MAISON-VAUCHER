"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Award,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { products } from "@/data/products";
import { formatINR } from "@/lib/format";

const showcaseSlugs = [
  "emerald-tachymeter-chronograph",
  "classique-5177-grand-feu",
  "patrimony-ultra-thin",
  "chronomaster-original",
];

const premierMaisons = [
  "Breguet",
  "Vacheron Constantin",
  "Jaeger-LeCoultre",
  "IWC Schaffhausen",
  "Zenith",
  "Blancpain",
  "Piaget",
];

export function Hero() {
  const showcaseWatches = showcaseSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const [activeIndex, setActiveIndex] = useState(0);
  const currentWatch = showcaseWatches[activeIndex] || products[0];

  const handlePrev = () => {
    setActiveIndex(
      (i) => (i - 1 + showcaseWatches.length) % showcaseWatches.length
    );
  };

  const handleNext = () => {
    setActiveIndex((i) => (i + 1) % showcaseWatches.length);
  };

  return (
    <section className="relative overflow-hidden border-b border-outline-subtle bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
        {/* Left Copy */}
        <div className="space-y-6 lg:col-span-7">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
            Haute Horlogerie • Geneva &amp; Mumbai
          </p>
          <h1 className="font-heading text-4xl font-semibold leading-tight tracking-tight text-neutral-100 sm:text-5xl lg:text-6xl">
            Time, Distilled to Permanence.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
            Discover rare, authenticated timepieces from the world&apos;s most
            revered maisons. Every watch is inspected by master horologists and
            delivered with insured provenance.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href="/shop" variant="primary" size="lg">
              Shop Now
            </Button>
            <Button href="/shop?sort=newest" variant="outline" size="lg">
              New Arrivals
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-neutral-300">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Authenticated Provenance
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-primary" />
              Insured Shipping
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Award className="h-4 w-4 text-primary" />
              5-Year Warranty
            </span>
          </div>
        </div>

        {/* Right Featured Timepiece Carousel */}
        <div className="relative lg:col-span-5">
          {/* Subtle Ambient Warm Gold Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full bg-radial from-primary/15 via-primary-container/15 to-transparent blur-2xl"
          />

          <div className="group relative rounded-sm border border-outline-gold-subtle bg-surface-card p-6 transition-all duration-300 hover:border-outline-gold">
            <Link
              href={`/product/${currentWatch.slug}`}
              className="relative block aspect-square w-full overflow-hidden rounded-sm bg-surface-elevated"
            >
              <SafeImage
                src={currentWatch.images[0]}
                alt={`${currentWatch.brand} ${currentWatch.name}`}
                fallbackTitle={`${currentWatch.brand} ${currentWatch.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="scale-110 object-cover object-center transition-transform duration-500 group-hover:scale-120"
              />
            </Link>

            <div className="mt-5 flex items-end justify-between gap-4 border-t border-outline-subtle pt-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[11px] font-medium uppercase tracking-widest text-primary">
                    Featured Timepiece
                  </p>
                  {currentWatch.reference && (
                    <span className="rounded-sm border border-outline-gold-subtle bg-surface-elevated px-2 py-0.5 text-[10px] font-medium text-neutral-300">
                      {currentWatch.reference}
                    </span>
                  )}
                </div>
                <Link
                  href={`/product/${currentWatch.slug}`}
                  className="mt-1 block font-heading text-xl font-semibold text-neutral-100 transition-colors hover:text-primary"
                >
                  {currentWatch.brand} {currentWatch.name}
                </Link>
                <Link
                  href={`/product/${currentWatch.slug}`}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary transition-colors hover:text-primary-hover"
                >
                  View Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <p className="shrink-0 text-lg font-semibold text-primary">
                {formatINR(currentWatch.price)}
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="mt-4 flex items-center justify-between border-t border-outline-subtle/60 pt-3">
              <div className="flex items-center gap-2">
                {showcaseWatches.map((w, idx) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show featured watch ${idx + 1}: ${w.name}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-5 bg-primary"
                        : "w-1.5 bg-outline hover:bg-neutral-400"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous featured timepiece"
                  className="rounded-sm border border-outline-subtle p-1.5 text-neutral-300 transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next featured timepiece"
                  className="rounded-sm border border-outline-subtle p-1.5 text-neutral-300 transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Premier Maison Crest Strip */}
      <div className="border-t border-outline-subtle/70 bg-surface-card/60 py-3.5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400 sm:px-6 lg:px-8">
          {premierMaisons.map((maison, idx) => (
            <React.Fragment key={maison}>
              {idx > 0 && (
                <span aria-hidden="true" className="text-outline">
                  •
                </span>
              )}
              <Link
                href={`/shop?brand=${encodeURIComponent(maison)}`}
                className="transition-colors hover:text-primary"
              >
                {maison}
              </Link>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
