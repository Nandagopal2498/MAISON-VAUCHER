/**
 * Formats a number in Indian Rupees (INR) using the Indian numbering system.
 * Example: 1450000 -> "₹14,50,000"
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Computes integer discount percentage from price and oldPrice.
 * Returns null if no valid discount exists.
 */
export function computeDiscountPercent(
  price: number,
  oldPrice?: number
): number | null {
  if (!oldPrice || oldPrice <= price) return null;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

/**
 * Formats an ISO timestamp in Asia/Kolkata (IST).
 * Example: "04 Dec 2026, 14:20 IST"
 */
export function formatDateIST(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("day")} ${get("month")} ${get("year")}, ${get("hour")}:${get("minute")} IST`;
}

const BRAND_DISPLAY_OVERRIDES: Record<string, string> = {
  FERRAGAMO: "Ferragamo",
  TIMEX: "Timex",
  VERSACE: "Versace",
  "ASTON MARTIN": "Aston Martin",
  GC: "GC",
};

/**
 * Normalizes brand display casing for filter sidebars and navigation menus
 * without altering the underlying canonical brand string.
 */
export function formatMaisonDisplay(brand: string): string {
  return BRAND_DISPLAY_OVERRIDES[brand] ?? brand;
}
