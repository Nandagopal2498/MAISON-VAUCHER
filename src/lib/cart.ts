import { CartItem, Product } from "@/types";
import {
  WHITE_GLOVE_FEE,
  WHITE_GLOVE_CITIES as BASE_WHITE_GLOVE_CITIES,
  COD_MAX_TOTAL,
} from "@/lib/constants";

export const CART_STORAGE_KEY = "maison_vaucher_cart";
export const PROMO_STORAGE_KEY = "maison_vaucher_promo";
export const ORDER_STORAGE_KEY = "maison_vaucher_last_order";
export const CHECKOUT_DRAFT_KEY = "maison_vaucher_checkout_draft";

export type DeliveryMethod = "armored" | "white-glove";

export const WHITE_GLOVE_CITIES = [
  ...BASE_WHITE_GLOVE_CITIES.map((c) => c.toLowerCase()),
  "new delhi",
  "gurgaon",
  "gurugram",
  "noida",
];
export { WHITE_GLOVE_FEE, COD_MAX_TOTAL };

export function isWhiteGloveEligible(city: string): boolean {
  return WHITE_GLOVE_CITIES.includes(city.trim().toLowerCase());
}

export function isSameDayPinEligible(pin: string): boolean {
  const clean = pin.trim();
  if (!/^[1-9]\d{5}$/.test(clean)) return false;
  return (
    clean.startsWith("400") ||
    clean.startsWith("110") ||
    clean.startsWith("121") ||
    clean.startsWith("122") ||
    clean.startsWith("201")
  );
}

export function loadCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        typeof item?.productId === "string" &&
        typeof item?.quantity === "number" &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

export function saveCartToStorage(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadPromoFromStorage(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(PROMO_STORAGE_KEY);
    return raw ? raw : null;
  } catch {
    return null;
  }
}

export function savePromoToStorage(code: string | null): void {
  if (typeof window === "undefined") return;
  try {
    if (code) {
      window.localStorage.setItem(PROMO_STORAGE_KEY, code);
    } else {
      window.localStorage.removeItem(PROMO_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function getCartTotalCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export interface CartLine {
  productId: string;
  product: Product | null;
  quantity: number;
  lineTotal: number;
  available: boolean;
}

export function calculatePricing(
  items: CartItem[],
  products: Product[],
  promoCode: string | null = null,
  deliveryMethod: DeliveryMethod = "armored"
) {
  const productMap = new Map(products.map((p) => [p.id, p]));
  let subtotal = 0;
  let hasUnavailableItems = false;

  const lines: CartLine[] = items.map((item) => {
    const product = productMap.get(item.productId) ?? null;
    const available = Boolean(product && product.inStock);

    if (!available || !product) {
      hasUnavailableItems = true;
      return {
        productId: item.productId,
        product,
        quantity: item.quantity,
        lineTotal: 0,
        available: false,
      };
    }

    const lineTotal = product.price * item.quantity;
    subtotal += lineTotal;
    return {
      productId: item.productId,
      product,
      quantity: item.quantity,
      lineTotal,
      available: true,
    };
  });

  const normalizedCode = promoCode?.trim().toUpperCase() || "";
  const discount =
    normalizedCode === "GENEVA10" ? Math.round(subtotal * 0.1) : 0;
  const totalAfterDiscount = Math.max(0, subtotal - discount);
  const deliveryFee = deliveryMethod === "white-glove" ? WHITE_GLOVE_FEE : 0;
  const total = totalAfterDiscount + deliveryFee;
  const isCodEligible = totalAfterDiscount <= COD_MAX_TOTAL;

  return {
    lines,
    hasUnavailableItems,
    subtotal,
    discount,
    totalAfterDiscount,
    deliveryFee,
    total,
    isCodEligible,
  };
}
