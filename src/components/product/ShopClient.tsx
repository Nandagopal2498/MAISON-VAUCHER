"use client";

import React, { useMemo, useRef, useState } from "react";
import { useSearchParams, useRouter, notFound } from "next/navigation";
import { SlidersHorizontal, X, LayoutGrid, List, Search } from "lucide-react";
import { products, CASE_SIZE_OPTIONS } from "@/data/products";
import { formatINR } from "@/lib/format";
import {
  filterProducts,
  sortProducts,
  paginateProducts,
  ProductSortOption,
} from "@/lib/products";
import { ProductCard } from "@/components/product/ProductCard";
import {
  FilterSidebar,
  FilterState,
  DEFAULT_FILTERS,
} from "@/components/product/FilterSidebar";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Pagination } from "@/components/ui/Pagination";
import { Button } from "@/components/ui/Button";

type SortOption = ProductSortOption;
const ITEMS_PER_PAGE = 9;

const BUDGET_PILLS = [
  { label: "All Timepieces", minPrice: DEFAULT_FILTERS.minPrice, maxPrice: DEFAULT_FILTERS.maxPrice },
  { label: "Under ₹50,000", minPrice: DEFAULT_FILTERS.minPrice, maxPrice: 50000 },
  { label: "₹50,000 – ₹2,00,000", minPrice: 50000, maxPrice: 200000 },
  { label: "₹2,00,000 – ₹10,00,000", minPrice: 200000, maxPrice: 1000000 },
  { label: "Haute Horlogerie ₹10,00,000+", minPrice: 1000000, maxPrice: DEFAULT_FILTERS.maxPrice },
] as const;

export function ShopClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [filters, setFilters] = useState<FilterState>(() => {
    const brandParam = searchParams.get("brand");
    const strapParam = searchParams.get("strap");
    const genderParam = searchParams.get("gender");
    const sizeParam = searchParams.get("size");
    const movementParam = searchParams.get("movement");
    const dialParam = searchParams.get("dial");
    const minPriceParam = searchParams.get("minPrice");
    const maxPriceParam = searchParams.get("maxPrice");
    const stockParam = searchParams.get("inStock");

    const parsedMin = minPriceParam ? Number(minPriceParam) : DEFAULT_FILTERS.minPrice;
    const parsedMax = maxPriceParam ? Number(maxPriceParam) : DEFAULT_FILTERS.maxPrice;

    return {
      brands: brandParam ? brandParam.split(",").filter(Boolean) : [],
      minPrice:
        !Number.isNaN(parsedMin) && parsedMin >= DEFAULT_FILTERS.minPrice
          ? parsedMin
          : DEFAULT_FILTERS.minPrice,
      maxPrice:
        !Number.isNaN(parsedMax) && parsedMax <= DEFAULT_FILTERS.maxPrice
          ? parsedMax
          : DEFAULT_FILTERS.maxPrice,
      straps: strapParam ? strapParam.split(",").filter(Boolean) : [],
      gender:
        genderParam === "Men's" || genderParam === "Unisex"
          ? genderParam
          : "all",
      caseSizes: sizeParam ? sizeParam.split(",").filter(Boolean) : [],
      movements: movementParam ? movementParam.split(",").filter(Boolean) : [],
      dialColors: dialParam ? dialParam.split(",").filter(Boolean) : [],
      inStockOnly: stockParam === "true",
    };
  });

  const query = searchParams.get("q") || "";
  const [sort, setSort] = useState<SortOption>(
    (searchParams.get("sort") as SortOption) || "popular"
  );
  const rawPageParam = searchParams.get("page");
  const isInvalidPageParam =
    rawPageParam !== null && !/^[1-9]\d*$/.test(rawPageParam);

  const [page, setPage] = useState<number>(
    rawPageParam && /^[1-9]\d*$/.test(rawPageParam) ? Number(rawPageParam) : 1
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">(
    searchParams.get("view") === "list" ? "list" : "grid"
  );
  const [mobileSearch, setMobileSearch] = useState(query);
  const gridTopRef = useRef<HTMLDivElement>(null);
  const filtersBtnRef = useRef<HTMLButtonElement>(null);

  const syncUrl = (
    nextFilters: FilterState,
    nextSort: SortOption,
    nextPage: number,
    nextQuery: string,
    nextView: "grid" | "list" = viewMode
  ) => {
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextFilters.brands.length > 0)
      params.set("brand", nextFilters.brands.join(","));
    if (nextFilters.minPrice > DEFAULT_FILTERS.minPrice)
      params.set("minPrice", String(nextFilters.minPrice));
    if (nextFilters.maxPrice < DEFAULT_FILTERS.maxPrice)
      params.set("maxPrice", String(nextFilters.maxPrice));
    if (nextFilters.straps.length > 0)
      params.set("strap", nextFilters.straps.join(","));
    if (nextFilters.gender !== "all") params.set("gender", nextFilters.gender);
    if (nextFilters.caseSizes.length > 0)
      params.set("size", nextFilters.caseSizes.join(","));
    if (nextFilters.movements.length > 0)
      params.set("movement", nextFilters.movements.join(","));
    if (nextFilters.dialColors.length > 0)
      params.set("dial", nextFilters.dialColors.join(","));
    if (nextFilters.inStockOnly) params.set("inStock", "true");
    if (nextSort !== "popular") params.set("sort", nextSort);
    if (nextView === "list") params.set("view", "list");
    if (nextPage > 1) params.set("page", String(nextPage));

    const qs = params.toString();
    router.push(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };

  const handleViewChange = (nextView: "grid" | "list") => {
    setViewMode(nextView);
    syncUrl(filters, sort, page, query, nextView);
  };

  const handleFiltersChange = (next: FilterState) => {
    setFilters(next);
    setPage(1);
    syncUrl(next, sort, 1, query);
  };

  const handleSortChange = (nextSort: SortOption) => {
    setSort(nextSort);
    setPage(1);
    syncUrl(filters, nextSort, 1, query);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    syncUrl(filters, sort, nextPage, query);
    gridTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleBudgetPill = (nextMin: number, nextMax: number) => {
    const nextFilters = { ...filters, minPrice: nextMin, maxPrice: nextMax };
    setFilters(nextFilters);
    setPage(1);
    syncUrl(nextFilters, sort, 1, query, viewMode);
  };

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
    setSort("popular");
    setPage(1);
    router.replace("/shop", { scroll: false });
  };

  const sorted = useMemo(() => {
    const filtered = filterProducts(products, filters, query);
    return sortProducts(filtered, sort);
  }, [filters, query, sort]);

  const {
    items: paginated,
    currentPage: safePage,
    totalPages,
    totalItems,
    showingStart,
    showingEnd,
  } = paginateProducts(sorted, page, ITEMS_PER_PAGE);

  if (isInvalidPageParam || (rawPageParam !== null && page > totalPages)) {
    notFound();
  }

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    ...(filters.brands.length === 1
      ? [
          { label: "Watches", href: "/shop" },
          { label: filters.brands[0] },
        ]
      : query.trim()
      ? [
          { label: "Watches", href: "/shop" },
          { label: `Search: "${query.trim()}"` },
        ]
      : [{ label: "Watches" }]),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      {/* Mobile full-width search */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          syncUrl(filters, sort, 1, mobileSearch);
        }}
        role="search"
        className="mb-5 flex items-center rounded-sm border border-outline-subtle bg-surface-card px-3.5 py-2.5 focus-within:border-primary md:hidden"
      >
        <Search className="mr-2.5 h-4 w-4 text-outline" />
        <input
          type="search"
          value={mobileSearch}
          onChange={(e) => setMobileSearch(e.target.value)}
          placeholder="Search brand or model..."
          aria-label="Search brand or model"
          className="w-full bg-transparent text-sm text-neutral-100 placeholder:text-outline focus:outline-none"
        />
      </form>

      <Breadcrumb items={breadcrumbItems} />

      {/* Title & Sort Row */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-outline-subtle pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-neutral-100 sm:text-4xl">
            The Collection
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            Authenticated luxury and designer timepieces, ready for insured
            dispatch across India.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs text-neutral-300">
            Showing {showingStart}–{showingEnd} of {totalItems} timepieces
            {totalPages > 1 ? ` · Page ${safePage} of ${totalPages}` : ""}
          </span>

          <button
            ref={filtersBtnRef}
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm border border-outline-gold-subtle bg-surface-card px-3.5 py-2 text-xs font-medium uppercase tracking-wider text-neutral-100 hover:border-primary hover:text-primary sm:flex-none lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-primary" />
            <span>
              Filters
              {filters.brands.length +
                filters.straps.length +
                filters.caseSizes.length +
                filters.movements.length +
                filters.dialColors.length +
                (filters.gender !== "all" ? 1 : 0) +
                (filters.inStockOnly ? 1 : 0) +
                (filters.minPrice > DEFAULT_FILTERS.minPrice ? 1 : 0) +
                (filters.maxPrice < DEFAULT_FILTERS.maxPrice ? 1 : 0) >
              0
                ? ` (${
                    filters.brands.length +
                    filters.straps.length +
                    filters.caseSizes.length +
                    filters.movements.length +
                    filters.dialColors.length +
                    (filters.gender !== "all" ? 1 : 0) +
                    (filters.inStockOnly ? 1 : 0) +
                    (filters.minPrice > DEFAULT_FILTERS.minPrice ? 1 : 0) +
                    (filters.maxPrice < DEFAULT_FILTERS.maxPrice ? 1 : 0)
                  })`
                : ""}
            </span>
          </button>

          <div className="flex items-center gap-2">
            <label
              htmlFor="shop-sort"
              className="text-xs font-medium uppercase tracking-wider text-neutral-400"
            >
              Sort by
            </label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(e) => handleSortChange(e.target.value as SortOption)}
              className="rounded-sm border border-outline-subtle bg-surface-card px-3.5 py-2 text-xs font-medium text-neutral-200 focus:border-primary focus:outline-none"
            >
              <option value="popular">Featured (In Stock First)</option>
              <option value="in-stock">Availability: In Stock First</option>
              <option value="best-sellers">Best Sellers</option>
              <option value="newest">New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          <div
            role="group"
            aria-label="View mode"
            className="hidden items-center rounded-sm border border-outline-subtle bg-surface-card p-0.5 sm:inline-flex"
          >
            <button
              type="button"
              onClick={() => handleViewChange("grid")}
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              className={`rounded-sm p-1.5 transition-colors ${
                viewMode === "grid"
                  ? "bg-primary text-surface"
                  : "text-neutral-400 hover:text-primary"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleViewChange("list")}
              aria-label="List view"
              aria-pressed={viewMode === "list"}
              className={`rounded-sm p-1.5 transition-colors ${
                viewMode === "list"
                  ? "bg-primary text-surface"
                  : "text-neutral-400 hover:text-primary"
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <FilterSidebar
            filters={filters}
            query={query}
            onChange={handleFiltersChange}
            onReset={handleReset}
            mobileOpen={mobileFiltersOpen}
            onCloseMobile={() => setMobileFiltersOpen(false)}
          />
        </div>

        <div ref={gridTopRef} className="lg:col-span-9">
          {/* Quick-Filter Budget Pills */}
          <div
            role="group"
            aria-label="Quick budget filters"
            className="mb-5 flex flex-wrap items-center gap-2"
          >
            {BUDGET_PILLS.map((pill) => {
              const active =
                filters.minPrice === pill.minPrice &&
                filters.maxPrice === pill.maxPrice;
              return (
                <button
                  key={pill.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleBudgetPill(pill.minPrice, pill.maxPrice)}
                  className={`min-h-[36px] rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-primary bg-primary text-surface"
                      : "border-outline-subtle bg-surface-card text-neutral-300 hover:border-outline-gold hover:text-primary"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Active Filter Chips */}
          {(query.trim() ||
            filters.brands.length > 0 ||
            filters.minPrice > DEFAULT_FILTERS.minPrice ||
            filters.maxPrice < DEFAULT_FILTERS.maxPrice ||
            filters.straps.length > 0 ||
            filters.gender !== "all" ||
            filters.caseSizes.length > 0 ||
            filters.movements.length > 0 ||
            filters.dialColors.length > 0 ||
            filters.inStockOnly) && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {query.trim() && (
                <button
                  type="button"
                  onClick={() => syncUrl(filters, sort, 1, "")}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-outline-gold-subtle bg-primary-container/60 px-3 py-1 text-xs text-primary hover:border-primary"
                >
                  <span>Search: &ldquo;{query.trim()}&rdquo;</span>
                  <X className="h-3 w-3" />
                </button>
              )}
              {filters.brands.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() =>
                    handleFiltersChange({
                      ...filters,
                      brands: filters.brands.filter((x) => x !== b),
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-sm border border-outline-gold-subtle bg-primary-container/60 px-3 py-1 text-xs text-primary hover:border-primary"
                >
                  <span>{b}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}
              {filters.minPrice > DEFAULT_FILTERS.minPrice && (
                <button
                  type="button"
                  onClick={() =>
                    handleFiltersChange({
                      ...filters,
                      minPrice: DEFAULT_FILTERS.minPrice,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-sm border border-outline-gold-subtle bg-primary-container/60 px-3 py-1 text-xs text-primary hover:border-primary"
                >
                  <span>Min: {formatINR(filters.minPrice)}</span>
                  <X className="h-3 w-3" />
                </button>
              )}
              {filters.maxPrice < DEFAULT_FILTERS.maxPrice && (
                <button
                  type="button"
                  onClick={() =>
                    handleFiltersChange({
                      ...filters,
                      maxPrice: DEFAULT_FILTERS.maxPrice,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-sm border border-outline-gold-subtle bg-primary-container/60 px-3 py-1 text-xs text-primary hover:border-primary"
                >
                  <span>Max: {formatINR(filters.maxPrice)}</span>
                  <X className="h-3 w-3" />
                </button>
              )}
              {filters.straps.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() =>
                    handleFiltersChange({
                      ...filters,
                      straps: filters.straps.filter((x) => x !== s),
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-sm border border-outline-gold-subtle bg-primary-container/60 px-3 py-1 text-xs text-primary hover:border-primary"
                >
                  <span>{s}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}
              {filters.gender !== "all" && (
                <button
                  type="button"
                  onClick={() =>
                    handleFiltersChange({ ...filters, gender: "all" })
                  }
                  className="inline-flex items-center gap-1.5 rounded-sm border border-outline-gold-subtle bg-primary-container/60 px-3 py-1 text-xs text-primary hover:border-primary"
                >
                  <span>{filters.gender}</span>
                  <X className="h-3 w-3" />
                </button>
              )}
              {filters.caseSizes.map((cs) => {
                const label =
                  CASE_SIZE_OPTIONS.find((o) => o.id === cs)?.label ?? cs;
                return (
                  <button
                    key={cs}
                    type="button"
                    onClick={() =>
                      handleFiltersChange({
                        ...filters,
                        caseSizes: filters.caseSizes.filter((x) => x !== cs),
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-sm border border-outline-gold-subtle bg-primary-container/60 px-3 py-1 text-xs text-primary hover:border-primary"
                  >
                    <span>{label}</span>
                    <X className="h-3 w-3" />
                  </button>
                );
              })}
              {filters.movements.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() =>
                    handleFiltersChange({
                      ...filters,
                      movements: filters.movements.filter((x) => x !== m),
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-sm border border-outline-gold-subtle bg-primary-container/60 px-3 py-1 text-xs text-primary hover:border-primary"
                >
                  <span>{m}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}
              {filters.dialColors.map((dc) => (
                <button
                  key={dc}
                  type="button"
                  onClick={() =>
                    handleFiltersChange({
                      ...filters,
                      dialColors: filters.dialColors.filter((x) => x !== dc),
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-sm border border-outline-gold-subtle bg-primary-container/60 px-3 py-1 text-xs text-primary hover:border-primary"
                >
                  <span>Dial: {dc}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}
              {filters.inStockOnly && (
                <button
                  type="button"
                  onClick={() =>
                    handleFiltersChange({ ...filters, inStockOnly: false })
                  }
                  className="inline-flex items-center gap-1.5 rounded-sm border border-outline-gold-subtle bg-primary-container/60 px-3 py-1 text-xs text-primary hover:border-primary"
                >
                  <span>In Stock Only</span>
                  <X className="h-3 w-3" />
                </button>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="ml-1 text-xs font-medium uppercase tracking-wider text-neutral-300 underline underline-offset-4 hover:text-primary"
              >
                Clear all
              </button>
            </div>
          )}
          {paginated.length === 0 ? (
            <div className="rounded-sm border border-outline-subtle bg-surface-card px-6 py-16 text-center">
              <h2 className="font-heading text-2xl font-semibold text-neutral-100">
                No timepieces match your filters
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-neutral-400">
                Try adjusting your Maison, price, or specification filters to
                view more watches.
              </p>
              <Button
                variant="outline"
                size="md"
                onClick={handleReset}
                className="mt-6"
              >
                Reset
              </Button>
            </div>
          ) : (
            <>
              <div
                className={
                  viewMode === "list"
                    ? "flex flex-col gap-5"
                    : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                }
              >
                {paginated.map((product, idx) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    view={viewMode}
                    priority={idx === 0}
                  />
                ))}
              </div>

              <Pagination
                currentPage={safePage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
