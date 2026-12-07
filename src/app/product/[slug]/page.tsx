import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Star, ShieldCheck, RotateCcw } from "lucide-react";
import { products } from "@/data/products";
import { getRelatedProducts } from "@/lib/products";
import { formatINR, computeDiscountPercent } from "@/lib/format";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductSpecs } from "@/components/product/ProductSpecs";
import { ProductDetailActions } from "@/components/product/ProductDetailActions";
import { RecentlyViewedTracker } from "@/components/product/RecentlyViewedTracker";
import { EmiPopover } from "@/components/product/EmiPopover";
import { ReviewCard } from "@/components/product/ReviewCard";
import { ProductCard } from "@/components/product/ProductCard";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) {
    return { title: "Timepiece Not Found" };
  }

  return {
    title: `${product.brand} ${product.name}`,
    description: product.description,
    openGraph: {
      title: `${product.brand} ${product.name} | Maison Vaucher`,
      description: product.description,
      images: product.images[0] ? [{ url: product.images[0] }] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const isOutOfStock = !product.inStock;
  const discount = computeDiscountPercent(product.price, product.oldPrice);
  const related = getRelatedProducts(products, product, 4);
  const countryOfOrigin =
    product.brand === "Glashütte Original"
      ? "Germany"
      : product.brand === "TIMEX"
      ? "United States"
      : "Switzerland";

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.brand} ${product.name}`,
    description: product.description,
    sku: product.reference ?? product.id,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    image: product.images,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `https://maisonvaucher.in/product/${product.slug}`,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating.toFixed(1),
      reviewCount: product.reviewCount,
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 pb-24 sm:px-6 md:pb-14 lg:px-8">
      <RecentlyViewedTracker productId={product.id} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          {
            label: product.brand,
            href: `/shop?brand=${encodeURIComponent(product.brand)}`,
          },
          { label: product.name },
        ]}
      />

      {/* Main Product Section */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <ProductGallery
            images={product.images}
            alt={`${product.brand} ${product.name}`}
            discountPercent={discount}
            isOutOfStock={isOutOfStock}
          />
        </div>

        <div className="space-y-6 lg:col-span-6">
          {/* Header Info */}
          <div className="space-y-3 border-b border-outline-subtle pb-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                {product.brand}
                {product.reference ? ` · REF. ${product.reference}` : ""}
              </p>
              <span
                className={`text-[11px] font-semibold uppercase tracking-wider ${
                  product.stock === 0
                    ? "text-error"
                    : product.stock <= 2
                    ? "text-warning"
                    : "text-success"
                }`}
              >
                {product.stock === 0
                  ? "● Sold Out"
                  : product.stock <= 2
                  ? `● Only ${product.stock} left`
                  : "● In Stock"}
              </span>
            </div>

            <h1 className="font-heading text-3xl font-semibold text-neutral-100 sm:text-4xl">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <div className="flex items-center gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-primary" />
                ))}
              </div>
              <span>
                {product.rating.toFixed(1)} ({product.reviewCount} collector
                reviews)
              </span>
            </div>

            <div className="pt-2">
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-semibold text-neutral-100">
                  {formatINR(product.price)}
                </span>
                {product.oldPrice && (
                  <span className="text-base text-neutral-400 line-through">
                    {formatINR(product.oldPrice)}
                  </span>
                )}
              </div>
              <p className="mt-1 text-[11px] uppercase tracking-wider text-primary">
                Inclusive of GST &amp; insured courier
              </p>
              <div className="mt-1.5">
                <EmiPopover price={product.price} />
              </div>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-neutral-300">
            {product.description}
          </p>

          <ProductDetailActions product={product} />

          {/* Info Box */}
          <div className="space-y-3 rounded-sm border border-outline-subtle bg-surface-card p-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-semibold text-neutral-100">
                  Complimentary Armored Delivery
                </p>
                <p className="text-[11px] text-neutral-400">
                  Dispatched within 24 hours. Arrives in 2–4 business days
                  across India with full transit insurance.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-semibold text-neutral-100">
                  14-Day Unworn Returns
                </p>
                <p className="text-[11px] text-neutral-400">
                  Free insured return pickup if seal and presentation box remain
                  intact.
                </p>
              </div>
            </div>
          </div>

          <ProductSpecs
            specifications={product.specs}
            countryOfOrigin={countryOfOrigin}
          />
        </div>
      </div>

      {/* Collector Reviews */}
      <section
        id="reviews"
        className="mt-20 scroll-mt-24 border-t border-outline-subtle pt-14"
      >
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
              Verified Owners
            </p>
            <h2 className="mt-1 font-heading text-2xl font-semibold text-neutral-100">
              Collector Reviews
            </h2>
          </div>
          <p className="text-xs font-medium text-neutral-300">
            {product.rating.toFixed(1)} / 5.0 · {product.reviewCount} Reviews
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {product.reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>

      {/* Related Timepieces */}
      <section className="mt-20 border-t border-outline-subtle pt-14">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
          Companion Pieces
        </p>
        <h2 className="mt-1 mb-8 font-heading text-2xl font-semibold text-neutral-100">
          Related Timepieces
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
