"use client";

import React, { useEffect, useState } from "react";
import { X, ChevronDown, ChevronUp } from "lucide-react";
import {
  products,
  MAISONS,
  STRAP_TYPES,
  CASE_SIZE_OPTIONS,
} from "@/data/products";
import { filterProducts } from "@/lib/products";
import { formatINR, formatMaisonDisplay } from "@/lib/format";
import { Button } from "@/components/ui/Button";

export interface FilterState {
  brands: string[];
  minPrice: number;
  maxPrice: number;
  straps: string[];
  gender: "all" | "Men's" | "Unisex";
  caseSizes: string[];
  movements: string[];
  dialColors: string[];
  inStockOnly: boolean;
}

export const DEFAULT_FILTERS: FilterState = {
  brands: [],
  minPrice: 5000,
  maxPrice: 7000000,
  straps: [],
  gender: "all",
  caseSizes: [],
  movements: [],
  dialColors: [],
  inStockOnly: false,
};

const MOVEMENT_OPTIONS = [
  { id: "Quartz", label: "Quartz" },
  { id: "Chronograph", label: "Chronograph" },
  { id: "Solar", label: "Solar Powered" },
];

const DIAL_COLOR_OPTIONS = [
  { id: "Black", label: "Black / Charcoal" },
  { id: "Green", label: "Green / Emerald" },
  { id: "Blue", label: "Blue / Navy" },
  { id: "Silver/White", label: "Silver / White" },
  { id: "MOP/Gold", label: "MOP / Champagne" },
  { id: "Red", label: "Red / Burgundy" },
];

interface FilterSidebarProps {
  filters: FilterState;
  query?: string;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const MIN_PRICE = 5000;
const MAX_PRICE = 7000000;

function priceToSlider(price: number): number {
  const clamped = Math.min(Math.max(price, MIN_PRICE), MAX_PRICE);
  const ratio =
    (Math.log(clamped) - Math.log(MIN_PRICE)) /
    (Math.log(MAX_PRICE) - Math.log(MIN_PRICE));
  return Math.round(ratio * 100);
}

function sliderToPrice(pos: number): number {
  if (pos >= 100) return MAX_PRICE;
  if (pos <= 0) return MIN_PRICE;
  const raw = Math.exp(
    Math.log(MIN_PRICE) +
      (pos / 100) * (Math.log(MAX_PRICE) - Math.log(MIN_PRICE))
  );
  return Math.round(raw / 500) * 500;
}

function toggleArrayItem(arr: string[], value: string): string[] {
  return arr.includes(value)
    ? arr.filter((v) => v !== value)
    : [...arr, value];
}

function FilterGroup({
  title,
  defaultOpen = true,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-outline-subtle pb-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-1 text-left text-[11px] font-semibold uppercase tracking-widest text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
      >
        <span>{title}</span>
        {open ? (
          <ChevronUp className="h-3.5 w-3.5" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5" />
        )}
      </button>
      {open && <div className="mt-3 space-y-2.5">{children}</div>}
    </div>
  );
}

export function FilterSidebar({
  filters,
  query = "",
  onChange,
  onReset,
  mobileOpen,
  onCloseMobile,
}: FilterSidebarProps) {
  const nonBrandFiltered = filterProducts(
    products,
    { ...filters, brands: [] },
    query
  );
  const content = (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-outline-subtle pb-3">
        <h2 className="font-heading text-lg font-semibold text-neutral-100">
          Refine
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="text-[11px] font-medium uppercase tracking-widest text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
        >
          Reset
        </button>
      </div>

      {/* Maison */}
      <FilterGroup title="Maison" defaultOpen>
        {MAISONS.map((brand) => {
          const count = nonBrandFiltered.filter(
            (p) => p.brand === brand
          ).length;
          const isChecked = filters.brands.some(
            (b) => b.toLowerCase() === brand.toLowerCase()
          );
          const isDisabled = count === 0 && !isChecked;
          return (
            <label
              key={brand}
              className={`flex items-center justify-between gap-2.5 text-xs ${
                isDisabled
                  ? "cursor-not-allowed text-neutral-500 opacity-50"
                  : "cursor-pointer text-neutral-300 hover:text-neutral-100"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  disabled={isDisabled}
                  checked={isChecked}
                  onChange={() =>
                    onChange({
                      ...filters,
                      brands: toggleArrayItem(filters.brands, brand),
                    })
                  }
                  className="h-3.5 w-3.5 rounded-sm border-outline bg-surface-elevated accent-primary disabled:cursor-not-allowed"
                />
                <span>{formatMaisonDisplay(brand)}</span>
              </span>
              <span className="text-[11px] text-neutral-400">({count})</span>
            </label>
          );
        })}
      </FilterGroup>

      {/* Price Range (Dual Handle + Numeric Inputs) */}
      <FilterGroup title="Price Range" defaultOpen>
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-neutral-200">
            {formatINR(filters.minPrice)}
          </span>
          <span className="text-neutral-500">–</span>
          <span className="font-medium text-neutral-200">
            {formatINR(filters.maxPrice)}
          </span>
        </div>

        {/* Dual-handle slider */}
        {(() => {
          const minPos = priceToSlider(filters.minPrice);
          const maxPos = priceToSlider(filters.maxPrice);
          return (
            <div className="relative flex h-6 items-center">
              <div className="h-1.5 w-full rounded-full bg-surface-elevated" />
              <div
                className="pointer-events-none absolute h-1.5 rounded-full bg-primary"
                style={{
                  left: `${minPos}%`,
                  width: `${Math.max(0, maxPos - minPos)}%`,
                }}
              />
              <input
                id="min-price-slider"
                aria-label="Minimum Price"
                type="range"
                min={0}
                max={100}
                step={1}
                value={minPos}
                onChange={(e) => {
                  const nextMin = Math.min(
                    sliderToPrice(Number(e.target.value)),
                    filters.maxPrice
                  );
                  onChange({ ...filters, minPrice: nextMin });
                }}
                className="pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent accent-primary [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-primary [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary"
              />
              <input
                id="max-price-slider"
                aria-label="Maximum Price"
                type="range"
                min={0}
                max={100}
                step={1}
                value={maxPos}
                onChange={(e) => {
                  const nextMax = Math.max(
                    sliderToPrice(Number(e.target.value)),
                    filters.minPrice
                  );
                  onChange({ ...filters, maxPrice: nextMax });
                }}
                className="pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent accent-primary [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-primary [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary"
              />
            </div>
          );
        })()}

        {/* Editable Min/Max Numeric Inputs */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div>
            <label
              htmlFor="min-price-input"
              className="mb-1 block text-[10px] uppercase tracking-wider text-neutral-400"
            >
              Min (₹)
            </label>
            <input
              id="min-price-input"
              type="number"
              min={5000}
              max={filters.maxPrice}
              step={1000}
              value={filters.minPrice}
              onChange={(e) => {
                const raw = Number(e.target.value);
                if (Number.isNaN(raw)) return;
                onChange({
                  ...filters,
                  minPrice: Math.max(5000, Math.min(raw, filters.maxPrice)),
                });
              }}
              className="w-full rounded-sm border border-outline-subtle bg-surface px-2.5 py-1.5 text-xs text-neutral-100 focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="max-price-input"
              className="mb-1 block text-[10px] uppercase tracking-wider text-neutral-400"
            >
              Max (₹)
            </label>
            <input
              id="max-price-input"
              type="number"
              min={filters.minPrice}
              max={7000000}
              step={1000}
              value={filters.maxPrice}
              onChange={(e) => {
                const raw = Number(e.target.value);
                if (Number.isNaN(raw)) return;
                onChange({
                  ...filters,
                  maxPrice: Math.min(7000000, Math.max(raw, filters.minPrice)),
                });
              }}
              className="w-full rounded-sm border border-outline-subtle bg-surface px-2.5 py-1.5 text-xs text-neutral-100 focus:border-primary focus:outline-none"
            />
          </div>
        </div>
      </FilterGroup>

      {/* Strap Type */}
      <FilterGroup title="Strap Type" defaultOpen>
        {STRAP_TYPES.map((strap) => {
          const count = products.filter((p) => p.strap === strap).length;
          return (
            <label
              key={strap}
              className="flex cursor-pointer items-center justify-between gap-2.5 text-xs text-neutral-300 hover:text-neutral-100"
            >
              <span className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={filters.straps.includes(strap)}
                  onChange={() =>
                    onChange({
                      ...filters,
                      straps: toggleArrayItem(filters.straps, strap),
                    })
                  }
                  className="h-3.5 w-3.5 rounded-sm border-outline bg-surface-elevated accent-primary"
                />
                <span>{strap}</span>
              </span>
              <span className="text-[11px] text-neutral-400">({count})</span>
            </label>
          );
        })}
      </FilterGroup>

      {/* Case Size */}
      <FilterGroup title="Case Size" defaultOpen>
        {CASE_SIZE_OPTIONS.map((opt) => {
          const count = products.filter((p) =>
            opt.id === "34-39"
              ? p.caseSize >= 34 && p.caseSize <= 39
              : p.caseSize >= 40
          ).length;
          return (
            <label
              key={opt.id}
              className="flex cursor-pointer items-center justify-between gap-2.5 text-xs text-neutral-300 hover:text-neutral-100"
            >
              <span className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={filters.caseSizes.includes(opt.id)}
                  onChange={() =>
                    onChange({
                      ...filters,
                      caseSizes: toggleArrayItem(filters.caseSizes, opt.id),
                    })
                  }
                  className="h-3.5 w-3.5 rounded-sm border-outline bg-surface-elevated accent-primary"
                />
                <span>{opt.label}</span>
              </span>
              <span className="text-[11px] text-neutral-400">({count})</span>
            </label>
          );
        })}
      </FilterGroup>

      {/* Movement Type (collapsed by default) */}
      <FilterGroup title="Movement" defaultOpen={false}>
        {MOVEMENT_OPTIONS.map((mov) => (
          <label
            key={mov.id}
            className="flex cursor-pointer items-center gap-2.5 text-xs text-neutral-300 hover:text-neutral-100"
          >
            <input
              type="checkbox"
              checked={filters.movements.includes(mov.id)}
              onChange={() =>
                onChange({
                  ...filters,
                  movements: toggleArrayItem(filters.movements, mov.id),
                })
              }
              className="h-3.5 w-3.5 rounded-sm border-outline bg-surface-elevated accent-primary"
            />
            <span>{mov.label}</span>
          </label>
        ))}
      </FilterGroup>

      {/* Dial Colour (collapsed by default) */}
      <FilterGroup title="Dial Colour" defaultOpen={false}>
        {DIAL_COLOR_OPTIONS.map((dc) => (
          <label
            key={dc.id}
            className="flex cursor-pointer items-center gap-2.5 text-xs text-neutral-300 hover:text-neutral-100"
          >
            <input
              type="checkbox"
              checked={filters.dialColors.includes(dc.id)}
              onChange={() =>
                onChange({
                  ...filters,
                  dialColors: toggleArrayItem(filters.dialColors, dc.id),
                })
              }
              className="h-3.5 w-3.5 rounded-sm border-outline bg-surface-elevated accent-primary"
            />
            <span>{dc.label}</span>
          </label>
        ))}
      </FilterGroup>

      {/* Gender (collapsed by default) */}
      <FilterGroup title="Gender" defaultOpen={false}>
        {(["all", "Men's", "Unisex"] as const).map((g) => (
          <label
            key={g}
            className="flex cursor-pointer items-center gap-2.5 text-xs text-neutral-300 hover:text-neutral-100"
          >
            <input
              type="radio"
              name="gender-filter"
              checked={filters.gender === g}
              onChange={() => onChange({ ...filters, gender: g })}
              className="h-3.5 w-3.5 border-outline bg-surface-elevated accent-primary"
            />
            <span>{g === "all" ? "All" : g}</span>
          </label>
        ))}
      </FilterGroup>

      {/* In Stock Only Toggle */}
      <div className="flex items-center justify-between pt-1 text-xs text-neutral-200">
        <label htmlFor="in-stock-toggle" className="cursor-pointer">
          In Stock Only ({products.filter((p) => p.stock > 0).length})
        </label>
        <button
          id="in-stock-toggle"
          type="button"
          role="switch"
          aria-checked={filters.inStockOnly}
          onClick={() =>
            onChange({ ...filters, inStockOnly: !filters.inStockOnly })
          }
          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            filters.inStockOnly
              ? "border-primary bg-primary"
              : "border-outline bg-surface-elevated"
          }`}
        >
          <span
            className={`inline-block h-3.5 w-3.5 transform rounded-full bg-surface transition-transform ${
              filters.inStockOnly ? "translate-x-4" : "translate-x-0.5"
            }`}
          />
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (no inner scrollbar) */}
      <aside
        aria-label="Filter watches"
        className="hidden rounded-sm border border-outline-subtle bg-surface-card p-6 lg:sticky lg:top-24 lg:block"
      >
        {content}
      </aside>

      {/* Mobile / Tablet Bottom Sheet */}
      {mobileOpen && (
        <MobileFilterSheet
          onClose={onCloseMobile}
          onReset={onReset}
        >
          {content}
        </MobileFilterSheet>
      )}
    </>
  );
}

function MobileFilterSheet({
  onClose,
  onReset,
  children,
}: {
  onClose: () => void;
  onReset: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Filter watches"
    >
      <div
        className="fixed inset-0 bg-scrim/75 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 flex max-h-[85dvh] w-full flex-col rounded-t-lg border-t border-outline-gold-subtle bg-surface-card p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-2xl">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-outline" />
        <div className="mb-4 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="text-neutral-400 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto pr-1">{children}</div>
        <div className="mt-4 flex gap-3 border-t border-outline-subtle pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="flex-1"
          >
            Reset
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={onClose}
            className="flex-1"
          >
            Apply
          </Button>
        </div>
      </div>
    </div>
  );
}
