"use client";

import React from "react";
import { CheckCircle2, X } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";

export function Toast() {
  const { toastMessage, canUndoRemove, undoRemove, dismissToast } = useCart();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-sm border border-outline-gold bg-surface-card px-4 py-3 text-sm text-neutral-100 shadow-2xl"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
      <span>{toastMessage}</span>
      {canUndoRemove && (
        <button
          type="button"
          onClick={undoRemove}
          className="ml-1 text-xs font-semibold uppercase tracking-wider text-primary underline underline-offset-4 hover:text-primary-hover focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
        >
          Undo
        </button>
      )}
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="ml-2 text-outline transition-colors hover:text-neutral-200"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
