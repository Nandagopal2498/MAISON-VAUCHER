import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const BUDGET_TIERS = [
  {
    eyebrow: "ENTRY CURATION",
    title: "Under ₹50,000",
    subtitle: "Quartz chronographs & everyday dress icons",
    href: "/shop?maxPrice=50000",
  },
  {
    eyebrow: "CONTEMPORARY",
    title: "₹50,000 – ₹1,50,000",
    subtitle: "Swiss sport-luxury & heritage references",
    href: "/shop?minPrice=50000&maxPrice=150000",
  },
  {
    eyebrow: "COLLECTOR GRADE",
    title: "₹1,50,000 – ₹5,00,000",
    subtitle: "In-house calibers & complications",
    href: "/shop?minPrice=150000&maxPrice=500000",
  },
  {
    eyebrow: "HAUTE HORLOGERIE",
    title: "₹5,00,000+",
    subtitle: "Flagship Geneva & Glashütte manufactures",
    href: "/shop?minPrice=500000",
  },
] as const;

export function ShopByBudget() {
  return (
    <section
      aria-label="Shop by Budget"
      className="border-b border-outline-subtle bg-surface py-14 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            TRANSPARENT INR PRICING
          </p>
          <h2 className="mt-2 font-heading text-3xl font-semibold text-neutral-100">
            Shop by Budget
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BUDGET_TIERS.map((tier) => (
            <Link
              key={tier.title}
              href={tier.href}
              className="group flex flex-col justify-between rounded-sm border border-outline-subtle bg-surface-card p-6 transition-colors hover:border-outline-gold"
            >
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                  {tier.eyebrow}
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold text-neutral-100 transition-colors group-hover:text-primary">
                  {tier.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
                  {tier.subtitle}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-primary">
                Explore <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
