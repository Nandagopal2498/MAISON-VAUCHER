"use client";

import { useEffect } from "react";

const RECENTLY_VIEWED_KEY = "mv-recently-viewed";

export function RecentlyViewedTracker({ productId }: { productId: string }) {
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(RECENTLY_VIEWED_KEY);
      const list = raw ? (JSON.parse(raw) as string[]) : [];
      const next = [
        productId,
        ...(Array.isArray(list) ? list.filter((id) => id !== productId) : []),
      ].slice(0, 8);
      window.localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, [productId]);

  return null;
}
