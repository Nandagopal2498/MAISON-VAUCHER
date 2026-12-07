"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";

interface StatusCardProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref?: string;
  onPrimaryClick?: () => void;
  secondaryLabel: string;
  secondaryHref: string;
  role?: "alert";
  focusHeadingOnMount?: boolean;
  usePlainLinks?: boolean;
}

export function StatusCard({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
  onPrimaryClick,
  secondaryLabel,
  secondaryHref,
  role,
  focusHeadingOnMount = false,
  usePlainLinks = false,
}: StatusCardProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (focusHeadingOnMount) {
      headingRef.current?.focus();
    }
  }, [focusHeadingOnMount]);

  const primaryClass =
    "inline-flex w-full sm:w-auto items-center justify-center rounded-sm bg-primary px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-surface motion-safe:transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface";
  const secondaryClass =
    "inline-flex w-full sm:w-auto items-center justify-center rounded-sm border border-outline-gold-subtle px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-neutral-100 motion-safe:transition-colors hover:border-primary hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

  return (
    <div className="flex min-h-[calc(100vh-14rem)] items-center justify-center px-4 py-12">
      <div
        role={role}
        className="w-full max-w-[420px] rounded-sm border border-outline-gold-subtle bg-surface-card p-8 text-center"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
          {eyebrow}
        </p>
        <h1
          ref={headingRef}
          tabIndex={focusHeadingOnMount ? -1 : undefined}
          className="mt-3 font-heading text-3xl font-semibold text-neutral-100 focus:outline-none"
        >
          {title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-neutral-300">
          {description}
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          {onPrimaryClick ? (
            <button
              type="button"
              onClick={onPrimaryClick}
              className={primaryClass}
            >
              {primaryLabel}
            </button>
          ) : usePlainLinks ? (
            <a href={primaryHref || "/shop"} className={primaryClass}>
              {primaryLabel}
            </a>
          ) : (
            <Link href={primaryHref || "/shop"} className={primaryClass}>
              {primaryLabel}
            </Link>
          )}

          {usePlainLinks ? (
            <a href={secondaryHref} className={secondaryClass}>
              {secondaryLabel}
            </a>
          ) : (
            <Link href={secondaryHref} className={secondaryClass}>
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
