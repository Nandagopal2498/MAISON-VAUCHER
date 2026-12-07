"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

const emptySubscribe = () => () => {};

function readWishlistIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem("mv-wishlist");
    const list = raw ? (JSON.parse(raw) as string[]) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function WishlistClient() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-96 animate-pulse rounded-sm border border-[#222222] bg-[#111111]"
          />
        ))}
      </div>
    );
  }

  const wishlistIds = readWishlistIds();
  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  if (savedProducts.length === 0) {
    return (
      <div className="rounded-sm border border-[#222222] bg-[#111111] p-12 text-center">
        <Heart className="mx-auto h-8 w-8 text-[#C9A24B]" />
        <h2 className="mt-4 font-serif text-2xl text-[#F5F2EB]">
          Your Wishlist is Empty
        </h2>
        <p className="mt-2 text-sm text-[#A8A29E]">
          Tap the heart icon on any timepiece to save it here for private
          review.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#C9A24B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0B] transition-colors hover:bg-[#D8B45E]"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {savedProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
