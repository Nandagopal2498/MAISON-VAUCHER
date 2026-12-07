import React from "react";
import { SafeImage } from "@/components/ui/SafeImage";

interface ProductThumbProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
}

export function ProductThumb({ src, alt, fallbackTitle }: ProductThumbProps) {
  return (
    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-sm border border-outline-gold-subtle bg-surface-elevated">
      <SafeImage
        src={src}
        alt={alt}
        fallbackTitle={fallbackTitle || alt}
        fill
        sizes="64px"
        className="object-cover object-center"
      />
    </div>
  );
}
