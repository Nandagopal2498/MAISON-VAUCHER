"use client";

import React, { useEffect, useState } from "react";
import { ZoomIn, X } from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";
import { Badge } from "@/components/ui/Badge";

interface ProductGalleryProps {
  images: string[];
  alt: string;
  discountPercent?: number | null;
  isOutOfStock?: boolean;
}

export function ProductGallery({
  images,
  alt,
  discountPercent,
  isOutOfStock,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeImages =
    images.length > 0 ? images.slice(0, 3) : ["/images/watches/watch-1.jpg"];
  const currentImage = safeImages[selectedIndex] || safeImages[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative aspect-square overflow-hidden rounded-sm border border-outline-subtle bg-surface-card">
        <SafeImage
          src={currentImage}
          alt={alt}
          fallbackTitle={alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="cursor-zoom-in object-contain p-8 transition-transform duration-300 hover:scale-105"
          onClick={() => setLightboxOpen(true)}
        />

        {discountPercent !== null &&
          discountPercent !== undefined &&
          !isOutOfStock && (
            <div className="absolute left-4 top-4">
              <Badge variant="gold">SAVE {discountPercent}%</Badge>
            </div>
          )}

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-sm border border-outline-subtle bg-surface/90 px-3 py-1.5 text-xs text-neutral-200 transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ZoomIn className="h-3.5 w-3.5" />
          Click to Zoom
        </button>
      </div>

      {/* 3 Thumbnails */}
      <div className="grid grid-cols-3 gap-3">
        {safeImages.map((img, idx) => (
          <button
            key={`${img}-${idx}`}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            aria-label={`View angle ${idx + 1}`}
            className={`relative aspect-square overflow-hidden rounded-sm border bg-surface-card transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              selectedIndex === idx
                ? "border-primary"
                : "border-outline-subtle hover:border-outline-gold"
            }`}
          >
            <SafeImage
              src={img}
              alt={`${alt} view ${idx + 1}`}
              fallbackTitle={`${alt} view ${idx + 1}`}
              fill
              sizes="160px"
              className="object-contain p-3"
            />
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed timepiece view"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close zoom"
            className="absolute right-6 top-6 rounded-sm border border-outline-subtle bg-surface-card p-2 text-neutral-200 hover:border-primary hover:text-primary"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative h-[80vh] w-full max-w-3xl overflow-hidden rounded-sm border border-outline-subtle bg-surface-card"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={currentImage}
              alt={alt}
              fallbackTitle={alt}
              fill
              sizes="90vw"
              className="object-contain p-8"
            />
          </div>
        </div>
      )}
    </div>
  );
}
