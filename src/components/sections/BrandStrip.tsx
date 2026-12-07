import React from "react";
import Link from "next/link";

const brandDisplay = [
  {
    label: "FERRAGAMO",
    query: "FERRAGAMO",
    subtitle: "Swiss Made",
    icon: (
      <svg viewBox="0 0 32 32" className="h-6 w-6 stroke-current" fill="none" strokeWidth="1.5">
        <circle cx="13" cy="16" r="7" />
        <circle cx="19" cy="16" r="7" />
      </svg>
    ),
  },
  {
    label: "VERSACE",
    query: "VERSACE",
    subtitle: "Swiss Made",
    icon: (
      <svg viewBox="0 0 32 32" className="h-6 w-6 stroke-current" fill="none" strokeWidth="1.5">
        <circle cx="16" cy="16" r="10" />
        <path d="M11 13l5 7 5-7M10 10h12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "ASTON MARTIN",
    query: "ASTON MARTIN",
    subtitle: "Chronographs",
    icon: (
      <svg viewBox="0 0 32 32" className="h-6 w-6 stroke-current" fill="none" strokeWidth="1.5">
        <path d="M4 14l12-3 12 3-4 4H8l-4-4z" strokeLinejoin="round" />
        <path d="M10 18h12" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "GC",
    query: "GC",
    subtitle: "Swiss Made",
    icon: (
      <svg viewBox="0 0 32 32" className="h-6 w-6 stroke-current" fill="none" strokeWidth="1.5">
        <path d="M18 10a6 6 0 1 0 0 12h2v-5h-4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="16" r="12" />
      </svg>
    ),
  },
  {
    label: "TIMEX",
    query: "TIMEX",
    subtitle: "Heritage",
    icon: (
      <svg viewBox="0 0 32 32" className="h-6 w-6 stroke-current" fill="none" strokeWidth="1.5">
        <circle cx="16" cy="16" r="10" />
        <path d="M16 10v6l4 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function BrandStrip() {
  return (
    <section
      id="brands"
      aria-label="Featured Watch Maisons"
      className="border-b border-outline-subtle bg-surface-card py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {brandDisplay.map((brand) => (
            <Link
              key={brand.label}
              href={`/shop?brand=${encodeURIComponent(brand.query)}`}
              className="group flex flex-col items-center justify-center gap-2 rounded-sm border border-outline-subtle/60 bg-surface/60 px-4 py-4 text-neutral-400 transition-all duration-200 hover:border-outline-gold hover:bg-surface-elevated hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="text-primary/80 transition-transform duration-200 group-hover:scale-110 group-hover:text-primary">
                {brand.icon}
              </span>
              <span className="font-heading text-sm font-semibold tracking-widest text-neutral-200 group-hover:text-primary">
                {brand.label}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-neutral-500">
                {brand.subtitle}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
