"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { CartItem } from "@/types";
import {
  getCartTotalCount,
  loadCartFromStorage,
  saveCartToStorage,
  loadPromoFromStorage,
  savePromoToStorage,
} from "@/lib/cart";
import { products } from "@/data/products";

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  isHydrated: boolean;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  promoCode: string | null;
  applyPromoCode: (code: string) => { ok: boolean; error?: string };
  removePromoCode: () => void;
  toastMessage: string | null;
  canUndoRemove: boolean;
  undoRemove: () => void;
  dismissToast: () => void;
  addItem: (
    productId: string,
    quantity?: number
  ) => { ok: boolean; error?: string };
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  getItemQuantity: (productId: string) => number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);
const emptySubscribe = () => () => {};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => loadCartFromStorage());
  const [promoCode, setPromoCode] = useState<string | null>(() =>
    loadPromoFromStorage()
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [lastRemoved, setLastRemoved] = useState<CartItem | null>(null);

  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (isHydrated) {
      saveCartToStorage(items);
    }
  }, [items, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      savePromoToStorage(promoCode);
    }
  }, [promoCode, isHydrated]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      setToastMessage(null);
      setLastRemoved(null);
    }, 3500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const addItem = (productId: string, quantity = 1) => {
    const product = products.find((p) => p.id === productId);
    if (!product) {
      return { ok: false, error: "Product not found." };
    }
    if (!product.inStock || product.stock <= 0) {
      return { ok: false, error: "This timepiece is currently out of stock." };
    }

    const existing = items.find((i) => i.productId === productId);
    const currentQty = existing ? existing.quantity : 0;
    const nextQty = currentQty + quantity;
    const maxAllowed = Math.min(10, product.stock);

    if (nextQty > maxAllowed) {
      return {
        ok: false,
        error:
          product.stock < 10
            ? `Only ${product.stock} ${product.stock === 1 ? "unit" : "units"} available in vault.`
            : "Maximum 10 units per timepiece.",
      };
    }

    setItems((prev) => {
      const idx = prev.findIndex((i) => i.productId === productId);
      if (idx === -1) {
        return [...prev, { productId, quantity }];
      }
      const updated = [...prev];
      updated[idx] = { productId, quantity: prev[idx].quantity + quantity };
      return updated;
    });

    setLastRemoved(null);
    setToastMessage("Added to cart");
    setIsDrawerOpen(true);
    return { ok: true };
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    const product = products.find((p) => p.id === productId);
    const maxAllowed = product ? Math.max(1, Math.min(10, product.stock)) : 10;
    const clamped = Math.min(quantity, maxAllowed);

    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: clamped } : item
      )
    );
  };

  const removeItem = (productId: string) => {
    const target = items.find((i) => i.productId === productId) ?? null;
    setItems((prev) => prev.filter((item) => item.productId !== productId));
    if (target) {
      setLastRemoved(target);
      setToastMessage("Item removed");
    }
  };

  const undoRemove = () => {
    if (!lastRemoved) return;
    setItems((prev) => {
      const exists = prev.some((i) => i.productId === lastRemoved.productId);
      if (exists) return prev;
      return [...prev, lastRemoved];
    });
    setLastRemoved(null);
    setToastMessage(null);
  };

  const applyPromoCode = (code: string) => {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) {
      return { ok: false, error: "Please enter a privilege code." };
    }
    if (trimmed !== "GENEVA10") {
      return { ok: false, error: "Invalid privilege code. Try GENEVA10." };
    }
    setPromoCode("GENEVA10");
    return { ok: true };
  };

  const removePromoCode = () => {
    setPromoCode(null);
  };

  const clearCart = () => {
    setItems([]);
    setPromoCode(null);
  };

  const getItemQuantity = (productId: string) => {
    return items.find((i) => i.productId === productId)?.quantity ?? 0;
  };

  const itemCount = getCartTotalCount(items);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        isHydrated,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        promoCode,
        applyPromoCode,
        removePromoCode,
        toastMessage,
        canUndoRemove: lastRemoved !== null,
        undoRemove,
        dismissToast: () => {
          setToastMessage(null);
          setLastRemoved(null);
        },
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        getItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
