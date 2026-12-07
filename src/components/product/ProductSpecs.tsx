import React from "react";
import { WatchSpecifications } from "@/types";

export function ProductSpecs({
  specifications,
  countryOfOrigin = "Switzerland",
}: {
  specifications: WatchSpecifications;
  countryOfOrigin?: string;
}) {
  const rows = [
    { label: "Case Size", value: specifications.caseSize },
    { label: "Case Material", value: specifications.caseMaterial },
    { label: "Movement", value: specifications.movement },
    { label: "Water Resistance", value: specifications.waterResistance },
    { label: "Strap", value: specifications.strap },
    { label: "Dial Color", value: specifications.dialColor },
    { label: "Country of Origin", value: countryOfOrigin },
    { label: "Warranty", value: specifications.warranty },
  ];

  return (
    <div className="rounded-sm border border-outline-subtle bg-surface-card">
      <div className="border-b border-outline-subtle px-5 py-3.5">
        <h2 className="font-heading text-base font-semibold text-neutral-100">
          Technical Specifications
        </h2>
      </div>
      <dl className="divide-y divide-outline-subtle">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-1 gap-1 px-5 py-3 text-xs sm:grid-cols-12 sm:items-center sm:gap-4"
          >
            <dt className="uppercase tracking-wider text-neutral-400 sm:col-span-4">
              {row.label}
            </dt>
            <dd className="font-medium text-neutral-100 sm:col-span-8">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
