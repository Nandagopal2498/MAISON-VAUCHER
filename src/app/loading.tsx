import React from "react";

export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center px-4">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-outline-subtle border-t-primary" />
        <p className="text-xs uppercase tracking-widest text-neutral-400">
          Loading Maison Vaucher...
        </p>
      </div>
    </div>
  );
}
