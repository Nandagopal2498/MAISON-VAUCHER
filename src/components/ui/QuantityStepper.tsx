"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";

interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  size?: "sm" | "md";
}

export function QuantityStepper({
  value,
  min = 1,
  max = 10,
  onChange,
  size = "md",
}: QuantityStepperProps) {
  const padClass = size === "sm" ? "px-2 py-1" : "px-3 py-2.5";

  return (
    <div className="inline-flex items-center rounded-sm border border-outline-subtle bg-surface-elevated">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className={`${padClass} text-neutral-300 transition-colors hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary`}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="min-w-[2.25rem] text-center text-xs font-medium text-neutral-100">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className={`${padClass} text-neutral-300 transition-colors hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary`}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
