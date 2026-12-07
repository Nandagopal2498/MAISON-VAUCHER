"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

interface PromoCodeInputProps {
  appliedCode: string | null;
  onApply: (code: string) => { ok: boolean; error?: string };
  onRemove: () => void;
}

export function PromoCodeInput({
  appliedCode,
  onApply,
  onRemove,
}: PromoCodeInputProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onApply(input);
    if (!res.ok) {
      setError(res.error || "Invalid privilege code.");
    } else {
      setError(null);
      setInput("");
    }
  };

  return (
    <div className="space-y-2">
      <label
        htmlFor="privilege-code-input"
        className="block text-[11px] font-semibold uppercase tracking-widest text-neutral-400"
      >
        PRIVILEGE CODE
      </label>

      {appliedCode ? (
        <div className="flex items-center justify-between rounded-sm border border-outline-gold-subtle bg-primary-container/60 px-3.5 py-2.5 text-xs">
          <span className="font-medium tracking-wider text-primary">
            {appliedCode} applied (10% off)
          </span>
          <button
            type="button"
            onClick={onRemove}
            aria-label="Remove privilege code"
            className="text-neutral-300 transition-colors hover:text-error"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            id="privilege-code-input"
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Try GENEVA10"
            aria-describedby={error ? "promo-code-error" : undefined}
            className="w-full rounded-sm border border-outline-subtle bg-surface-elevated px-3.5 py-2 text-xs text-neutral-100 placeholder:text-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <button
            type="submit"
            className="shrink-0 rounded-sm border border-outline-gold px-4 py-2 text-xs font-medium uppercase tracking-wider text-primary transition-colors hover:bg-primary-container hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            APPLY
          </button>
        </form>
      )}

      {error && (
        <p id="promo-code-error" role="alert" className="text-xs text-error">
          {error}
        </p>
      )}
    </div>
  );
}
