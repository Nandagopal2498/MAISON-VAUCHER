import React from "react";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import { Logo } from "@/components/Logo";

export function CheckoutHeader() {
  return (
    <header className="border-b border-outline-subtle bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-300 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return to Bag</span>
        </Link>

        <Logo variant="checkout" />

        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-primary">
          <Lock className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">GUEST CHECKOUT</span>
        </div>
      </div>
    </header>
  );
}
