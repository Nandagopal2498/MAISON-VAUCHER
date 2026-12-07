import React from "react";
import Link from "next/link";
import { ShieldCheck, BadgeCheck, Truck, RotateCcw } from "lucide-react";
import { WARRANTY_YEARS, RETURN_DAYS } from "@/lib/constants";

const trustItems = [
  {
    icon: ShieldCheck,
    title: "100% Genuine Provenance",
    description: "Every timepiece is authenticated by master horologists.",
    href: "/provenance",
    linkLabel: "Learn more",
  },
  {
    icon: BadgeCheck,
    title: `${WARRANTY_YEARS}-Year Warranty`,
    description: "Comprehensive mechanical coverage on all acquisitions.",
    href: "/warranty",
    linkLabel: "Learn more",
  },
  {
    icon: Truck,
    title: "Free Insured Shipping",
    description: "Armoured, fully insured pan-India doorstep delivery.",
    href: "/shipping",
    linkLabel: "Learn more",
  },
  {
    icon: RotateCcw,
    title: `Easy ${RETURN_DAYS}-Day Returns`,
    description: "Unworn timepieces eligible for hassle-free return.",
    href: "/warranty#returns",
    linkLabel: "Learn more",
  },
];

export function TrustBar() {
  return (
    <section
      aria-label="Maison Vaucher Guarantees"
      className="border-b border-outline-subtle bg-surface-card py-12"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {trustItems.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-outline-gold-subtle bg-primary-container text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-neutral-100">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  className="mt-1.5 inline-block text-[11px] font-medium uppercase tracking-wider text-primary transition-colors hover:text-primary-hover"
                >
                  {item.linkLabel} →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
