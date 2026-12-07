import { DeliveryMethod } from "@/lib/cart";
import {
  SAME_DAY_CUTOFF_HOUR,
  STANDARD_DELIVERY_BUSINESS_DAYS,
} from "@/lib/constants";

export const MV_LAST_ORDER_KEY = "mv-last-order";
export const MV_ORDERS_KEY = "mv-orders";

export interface OrderLineItem {
  slug: string;
  brand: string;
  name: string;
  price: number;
  qty: number;
  image: string;
  caseSize?: string;
  colour?: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  deliveryMethod: DeliveryMethod;
  items: OrderLineItem[];
  subtotal: number;
  discount?: {
    code: string;
    amount: number;
  };
  shipping: number;
  total: number;
  estDelivery: string;
  paymentType?: "card" | "upi" | "cod";
  cardLast4?: string;
  fixedStatus?: "PLACED" | "AUTHENTICATED" | "IN TRANSIT" | "DELIVERED";
}

export function generateOrderReference(): string {
  const year = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
  }).format(new Date());

  const buf = new Uint32Array(1);
  if (typeof window !== "undefined" && window.crypto) {
    window.crypto.getRandomValues(buf);
  } else {
    buf[0] = Math.floor(10000 + Math.random() * 90000);
  }
  const rand5 = String(10000 + (buf[0] % 90000));
  return `MV-${year}-${rand5}`;
}

export function computeEstDeliveryISO(
  createdAtIso: string,
  deliveryMethod: DeliveryMethod
): string {
  const date = new Date(createdAtIso);

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    hour12: false,
  }).formatToParts(date);

  const getPart = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);

  const istYear = getPart("year");
  const istMonth = getPart("month") - 1;
  const istDay = getPart("day");
  const istHour = getPart("hour");

  const target = new Date(Date.UTC(istYear, istMonth, istDay, 12, 0, 0));

  if (deliveryMethod === "white-glove") {
    if (istHour >= SAME_DAY_CUTOFF_HOUR) {
      target.setUTCDate(target.getUTCDate() + 1);
    }
  } else {
    let businessDaysAdded = 0;
    while (businessDaysAdded < STANDARD_DELIVERY_BUSINESS_DAYS.max) {
      target.setUTCDate(target.getUTCDate() + 1);
      const dayOfWeek = target.getUTCDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        businessDaysAdded++;
      }
    }
  }

  return target.toISOString();
}

export function formatEstDeliveryShort(isoDate: string): string {
  const target = new Date(isoDate);
  if (Number.isNaN(target.getTime())) return "";
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
  }).format(target);
  const dayNum = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
  }).format(target);
  const monthShort = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    month: "short",
  }).format(target);
  const yearNum = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
  }).format(target);

  return `${weekday}, ${dayNum} ${monthShort} ${yearNum}`;
}

export function saveOrderToStorage(order: OrderRecord): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MV_LAST_ORDER_KEY, JSON.stringify(order));
    const rawList = window.localStorage.getItem(MV_ORDERS_KEY);
    const existing = rawList ? (JSON.parse(rawList) as OrderRecord[]) : [];
    const filtered = Array.isArray(existing)
      ? existing.filter((o) => o.id !== order.id)
      : [];
    const updated = [order, ...filtered].slice(0, 10);
    window.localStorage.setItem(MV_ORDERS_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }
}

export function loadLastOrderFromStorage(): OrderRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(MV_LAST_ORDER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as OrderRecord;
    return parsed?.id ? parsed : null;
  } catch {
    return null;
  }
}

export function loadOrdersFromStorage(): OrderRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(MV_ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as OrderRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function normalizeIndianPhoneLast10(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits.slice(-10);
}
