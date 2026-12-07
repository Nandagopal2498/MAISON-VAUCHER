"use client";

import React, { useState } from "react";
import Image, { ImageProps } from "next/image";
import { Watch } from "lucide-react";

interface SafeImageProps extends Omit<ImageProps, "onError"> {
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  fallbackTitle,
  className = "",
  ...props
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-surface-elevated p-4 text-center ${className}`}
      >
        <Watch className="h-7 w-7 text-primary/60" />
        <span className="line-clamp-2 text-[11px] font-medium tracking-wide text-neutral-400">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
