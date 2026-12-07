"use client";

import React from "react";

interface DeliveryOptionProps {
  id: string;
  name: string;
  value: string;
  checked: boolean;
  disabled?: boolean;
  title: string;
  subtitle: string;
  priceLabel: string;
  disabledNote?: string;
  onSelect: () => void;
}

export function DeliveryOption({
  id,
  name,
  value,
  checked,
  disabled = false,
  title,
  subtitle,
  priceLabel,
  disabledNote,
  onSelect,
}: DeliveryOptionProps) {
  return (
    <label
      htmlFor={id}
      className={`flex cursor-pointer items-center justify-between gap-4 rounded-sm border p-4 transition-colors ${
        disabled
          ? "cursor-not-allowed border-outline-subtle bg-surface opacity-55"
          : checked
          ? "border-primary bg-primary-container/25"
          : "border-outline-subtle bg-surface-elevated hover:border-outline-gold"
      }`}
    >
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="radio"
          name={name}
          value={value}
          checked={checked}
          disabled={disabled}
          onChange={onSelect}
          className="mt-1 h-4 w-4 shrink-0 accent-primary"
        />
        <div>
          <p className="text-sm font-medium text-neutral-100">{title}</p>
          <p className="mt-0.5 text-xs text-neutral-400">{subtitle}</p>
          {disabled && disabledNote && (
            <p className="mt-1 text-[11px] text-warning">{disabledNote}</p>
          )}
        </div>
      </div>

      <span
        className={`shrink-0 text-xs font-semibold ${
          priceLabel === "FREE" ? "text-primary" : "text-neutral-100"
        }`}
      >
        {priceLabel}
      </span>
    </label>
  );
}
