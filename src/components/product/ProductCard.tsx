"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingBag, Check, Eye, Star, Heart, X } from "lucide-react";
import { Product } from "@/types";
import { formatINR, computeDiscountPercent } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { useCart } from "@/components/cart/CartProvider";
import { useCompare } from "@/components/product/CompareProvider";
import { EmiPopover } from "@/components/product/EmiPopover";

interface ProductCardProps {
  product: Product;
  large?: boolean;
  badgeOverride?: string;
  view?: "grid" | "list";
  priority?: boolean;
}

export function ProductCard({
  product,
  large = false,
  badgeOverride,
  view = "grid",
  priority = false,
}: ProductCardProps) {
  const { addItem } = useCart();
  const { isCompared, toggleCompare } = useCompare();
  const [added, setAdded] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  useEffect(() => {
    if (!quickViewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuickViewOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quickViewOpen]);
  const [wishlisted, setWishlisted] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      const raw = window.localStorage.getItem("mv-wishlist");
      const list = raw ? (JSON.parse(raw) as string[]) : [];
      return list.includes(product.id);
    } catch {
      return false;
    }
  });
  const [feedback, setFeedback] = useState<string | null>(null);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const next = !wishlisted;
    setWishlisted(next);
    try {
      const raw = window.localStorage.getItem("mv-wishlist");
      const list = raw ? (JSON.parse(raw) as string[]) : [];
      const updated = next
        ? Array.from(new Set([...list, product.id]))
        : list.filter((id) => id !== product.id);
      window.localStorage.setItem("mv-wishlist", JSON.stringify(updated));
      window.dispatchEvent(new Event("mv-wishlist-updated"));
    } catch {
      // Ignore storage errors
    }
  };

  const isOutOfStock = !product.inStock || product.stock === 0;
  const isHauteHorlogerie = product.price >= 1000000;
  const discount = computeDiscountPercent(product.price, product.oldPrice);
  const badgeLabel = badgeOverride
    ? badgeOverride
    : discount !== null
    ? `SAVE ${discount}%`
    : null;

  const handleAdd = () => {
    if (isOutOfStock) return;
    const res = addItem(product.id, 1);
    if (res.ok) {
      setAdded(true);
      setFeedback(null);
      setTimeout(() => setAdded(false), 1800);
    } else if (res.error) {
      setFeedback(res.error);
      setTimeout(() => setFeedback(null), 2500);
    }
  };

  const hasSecondImage = Boolean(product.images[1]);

  return (
    <article
      className={`group flex rounded-sm border border-outline-subtle bg-surface-card transition-all duration-300 hover:border-outline-gold focus-within:border-outline-gold ${
        view === "list"
          ? "flex-col sm:flex-row sm:items-stretch"
          : "flex-col justify-between"
      }`}
    >
      <div
        className={`flex flex-1 ${
          view === "list" ? "flex-col sm:flex-row" : "flex-col"
        }`}
      >
        <Link
          href={`/product/${product.slug}`}
          className={`relative block overflow-hidden bg-surface-elevated ${
            view === "list"
              ? "aspect-square w-full shrink-0 sm:w-52"
              : large
              ? "aspect-[4/3]"
              : "aspect-square"
          }`}
        >
          <SafeImage
            src={product.images[0]}
            alt={`${product.brand} ${product.name}`}
            fallbackTitle={`${product.brand} ${product.name}`}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`scale-105 object-cover object-center transition-all duration-500 ${
              hasSecondImage
                ? "group-hover:opacity-0"
                : "group-hover:scale-115"
            }`}
          />
          {hasSecondImage && (
            <SafeImage
              src={product.images[1]}
              alt={`${product.brand} ${product.name} alternate view`}
              fallbackTitle={`${product.brand} ${product.name}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="scale-105 object-cover object-center opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}

          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {badgeLabel && !isOutOfStock && (
              <Badge variant="gold">{badgeLabel}</Badge>
            )}
            {isOutOfStock && <Badge variant="error">Out of Stock</Badge>}
          </div>

          <button
            type="button"
            onClick={toggleWishlist}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            aria-pressed={wishlisted}
            className={`absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              wishlisted
                ? "border-primary bg-primary-container text-primary"
                : "border-outline-subtle bg-surface/85 text-neutral-300 hover:border-primary hover:text-primary"
            }`}
          >
            <Heart
              className={`h-4 w-4 ${wishlisted ? "fill-primary" : ""}`}
            />
          </button>

          {/* Hover Quick Actions */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="absolute right-3 bottom-3 z-10 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setQuickViewOpen(true);
              }}
              aria-label={`Quick view ${product.name}`}
              title={`Quick view ${product.name}`}
              className="flex h-8 w-8 items-center justify-center rounded-sm border border-outline-subtle bg-surface/90 text-neutral-200 transition-colors hover:border-primary hover:text-primary"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>
        </Link>

        <div className="flex min-w-0 flex-1 flex-col p-5">
          <p className="select-none text-[11px] font-medium uppercase tracking-widest text-primary">
            {product.brand}
          </p>
          <Link
            href={`/product/${product.slug}`}
            title={product.name}
            className="mt-1 block truncate font-heading text-lg font-semibold leading-snug text-neutral-100 transition-colors hover:text-primary"
          >
            {product.name}
          </Link>

          <p
            title={`${product.caseSize} mm · ${product.specs.movement} · New${
              product.reference ? ` · ${product.reference}` : ""
            }`}
            className="mt-1.5 select-none text-xs leading-relaxed text-neutral-300"
          >
            {product.caseSize} mm · {product.specs.movement} · New
            {product.reference ? ` · ${product.reference}` : ""}
          </p>

          <div className="mt-2 flex select-none items-center justify-between gap-2 text-xs text-neutral-300">
            <Link
              href={`/product/${product.slug}#reviews`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <Star className="h-3.5 w-3.5 fill-primary text-primary" />
              <span className="font-medium text-neutral-100">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-neutral-300 hover:underline underline-offset-2">
                ({product.reviewCount} reviews)
              </span>
            </Link>
            {product.stock === 0 ? (
              <span className="text-[11px] font-medium text-error">
                Sold Out
              </span>
            ) : product.stock <= 2 ? (
              <span className="text-[11px] font-medium text-warning">
                Only {product.stock} left
              </span>
            ) : null}
          </div>

          <div className="mt-auto pt-3 select-none">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="whitespace-nowrap text-base font-semibold text-neutral-100">
                {formatINR(product.price)}
              </span>
              {product.oldPrice && (
                <span className="whitespace-nowrap text-sm text-neutral-400 line-through">
                  {formatINR(product.oldPrice)}
                </span>
              )}
            </div>
            <div className="mt-0.5">
              <EmiPopover price={product.price} compact />
            </div>
            <div className="mt-2">
              <label className="inline-flex cursor-pointer items-center gap-2 text-[11px] text-neutral-400 hover:text-primary">
                <input
                  type="checkbox"
                  checked={isCompared(product.id)}
                  onChange={() => toggleCompare(product.id)}
                  className="h-3.5 w-3.5 accent-[#C9A24B]"
                />
                Compare
              </label>
            </div>
          </div>
        </div>
      </div>

      <div
        className={
          view === "list"
            ? "flex flex-col justify-end p-5 sm:w-56 sm:border-l sm:border-outline-subtle"
            : "px-5 pb-5"
        }
      >
        {feedback && (
          <p className="mb-2 text-xs text-warning" role="status">
            {feedback}
          </p>
        )}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          {isHauteHorlogerie ? (
            <>
              <Button
                href={`/product/${product.slug}`}
                variant="primary"
                size="sm"
                className="min-h-[44px] w-full sm:flex-1"
              >
                View Timepiece
              </Button>
              <Button
                href="/concierge"
                variant="outline"
                size="sm"
                className="min-h-[44px] w-full shrink-0 sm:w-auto"
              >
                Concierge
              </Button>
            </>
          ) : (
            <>
              <Button
                variant={isOutOfStock ? "disabled" : "primary"}
                size="sm"
                disabled={isOutOfStock}
                onClick={handleAdd}
                className="min-h-[44px] w-full sm:flex-1"
              >
                {isOutOfStock ? (
                  "Out of Stock"
                ) : added ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Added ✓
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Add to Cart
                  </>
                )}
              </Button>
              <button
                type="button"
                onClick={() => setQuickViewOpen(true)}
                aria-label={`Quick view ${product.name}`}
                title={`Quick view ${product.name}`}
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-1.5 rounded-sm border border-outline-gold px-3 py-2 text-xs font-medium uppercase tracking-wider text-primary transition-colors hover:bg-primary-container hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:w-auto"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>View</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${product.brand} ${product.name}`}
          onClick={() => setQuickViewOpen(false)}
        >
          <div
            className="relative grid w-full max-w-2xl grid-cols-1 gap-6 rounded-sm border border-outline-gold-subtle bg-surface-card p-6 shadow-2xl sm:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuickViewOpen(false)}
              aria-label="Close quick view"
              className="absolute right-4 top-4 rounded-sm p-1 text-neutral-400 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-square overflow-hidden rounded-sm border border-outline-subtle bg-surface-elevated sm:col-span-5">
              <SafeImage
                src={product.images[0]}
                alt={`${product.brand} ${product.name}`}
                fallbackTitle={product.name}
                fill
                sizes="300px"
                className="object-contain p-4"
              />
            </div>

            <div className="flex flex-col justify-between space-y-4 sm:col-span-7">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-primary">
                  {product.brand}
                  {product.reference ? ` · ${product.reference}` : ""}
                </p>
                <h2 className="mt-1 font-heading text-2xl font-semibold text-neutral-100">
                  {product.name}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-neutral-300">
                  {product.description}
                </p>

                <dl className="mt-4 grid grid-cols-2 gap-2 border-y border-outline-subtle py-3 text-[11px]">
                  <div>
                    <dt className="text-neutral-400">Case</dt>
                    <dd className="font-medium text-neutral-100">
                      {product.caseSize} mm
                    </dd>
                  </div>
                  <div>
                    <dt className="text-neutral-400">Movement</dt>
                    <dd className="truncate font-medium text-neutral-100">
                      {product.specs.movement}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-neutral-400">Strap</dt>
                    <dd className="font-medium text-neutral-100">
                      {product.strap}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-neutral-400">Water Resistance</dt>
                    <dd className="font-medium text-neutral-100">
                      {product.specs.waterResistance}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-3">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xl font-semibold text-primary">
                    {formatINR(product.price)}
                  </span>
                  {product.oldPrice && (
                    <span className="text-sm text-neutral-400 line-through">
                      {formatINR(product.oldPrice)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    variant={isOutOfStock ? "disabled" : "primary"}
                    size="sm"
                    disabled={isOutOfStock}
                    onClick={handleAdd}
                    className="flex-1"
                  >
                    {isOutOfStock
                      ? "Out of Stock"
                      : added
                      ? "Added ✓"
                      : "Add to Cart"}
                  </Button>
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={() => setQuickViewOpen(false)}
                    className="rounded-sm border border-outline-gold px-3.5 py-2 text-xs font-medium uppercase tracking-wider text-primary hover:bg-primary-container"
                  >
                    Full Details →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
