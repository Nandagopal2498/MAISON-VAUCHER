"use client";

import React, { useEffect } from "react";
import { StatusCard } from "@/components/StatusCard";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0B0B0B] text-neutral-100 antialiased">
        <StatusCard
          eyebrow="SOMETHING WENT WRONG"
          title="Vault Temporarily Unavailable"
          description="We could not load this page. Please try again."
          primaryLabel="TRY AGAIN"
          onPrimaryClick={reset}
          secondaryLabel="RETURN HOME"
          secondaryHref="/"
          role="alert"
          focusHeadingOnMount
          usePlainLinks
        />
      </body>
    </html>
  );
}
