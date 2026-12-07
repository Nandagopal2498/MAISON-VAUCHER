import React from "react";
import Link from "next/link";
import Image from "next/image";

type LogoVariant = "header" | "mobile" | "checkout" | "footer";

const variantConfig: Record<
  LogoVariant,
  { height: number; width: number; textClass: string; gapClass: string }
> = {
  header: {
    height: 28,
    width: 25,
    textClass: "text-lg sm:text-xl",
    gapClass: "gap-2.5",
  },
  mobile: {
    height: 24,
    width: 21,
    textClass: "text-sm sm:text-lg",
    gapClass: "gap-1.5 sm:gap-2",
  },
  checkout: {
    height: 28,
    width: 25,
    textClass: "text-base sm:text-lg",
    gapClass: "gap-2",
  },
  footer: {
    height: 32,
    width: 29,
    textClass: "text-xl",
    gapClass: "gap-2.5",
  },
};

export function Logo({
  variant = "header",
  className = "",
}: {
  variant?: LogoVariant;
  className?: string;
}) {
  const cfg = variantConfig[variant];

  return (
    <Link
      href="/"
      aria-label="Maison Vaucher home"
      className={`inline-flex items-center ${cfg.gapClass} font-heading ${cfg.textClass} font-semibold tracking-wider text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
    >
      <Image
        src="/images/logo-emblem.png"
        alt=""
        width={cfg.width}
        height={cfg.height}
        priority
        className="shrink-0 object-contain"
      />
      <span>MAISON VAUCHER</span>
    </Link>
  );
}
