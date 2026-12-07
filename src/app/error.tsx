"use client";

import React, { useEffect } from "react";
import { StatusCard } from "@/components/StatusCard";

export default function ErrorPage({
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
    />
  );
}
