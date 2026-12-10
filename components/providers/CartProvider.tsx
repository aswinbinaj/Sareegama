"use client";

import {
  createContext,
  useCallback,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { SIGNATURE_PRODUCTS } from "@/data/products";
import type { CartItem } from "@/types/product";

const CART_STORAGE_KEY = "sareegamaa_cart_v1";
const CART_EVENT = "sareegamaa:cart-changed";
const VALID_PRODUCT_IDS = new Set(SIGNATURE_PRODUCTS.map((p) => p.id));
const PRODUCT_MAP = new Map(SIGNATURE_PRODUCTS.map((p) => [p.id, p]));
const EMPTY_CART: CartItem[] = [];

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotalInr: number;
  isHydrated: boolean;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (
    productId: string,
    quantity?: number,
    blouseStitching?: CartItem["blouseStitching"],
    showDrawer?: boolean
  ) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

let cachedRaw: string | null = null;
let cachedParsed: CartItem[] = EMPTY_CART;

function getStoredCartSnapshot(): CartItem[] {
  if (typeof window === "undefined") {
    return EMPTY_CART;
  }
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedParsed;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_CART;
      return cachedParsed;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedParsed = EMPTY_CART;
      return cachedParsed;
    }
    cachedParsed = parsed.filter(
      (item): item is CartItem =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as CartItem).productId === "string" &&
        VALID_PRODUCT_IDS.has((item as CartItem).productId) &&
        typeof (item as CartItem).quantity === "number" &&
        (item as CartItem).quantity > 0
    );
    return cachedParsed;
  } catch {
    return EMPTY_CART;
  }
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function subscribeToCart(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === CART_STORAGE_KEY) {
      callback();
    }
  };
  const handleCustom = () => callback();

  window.addEventListener("storage", handleStorage);
  window.addEventListener(CART_EVENT, handleCustom);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CART_EVENT, handleCustom);
  };
}

function writeStoredCart(items: CartItem[]) {
  if (typeof window === "undefined") {
    return;
  }
  const serialized = JSON.stringify(items);
  cachedRaw = serialized;
  cachedParsed = items;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota or private-browsing write failures.
  }
  window.dispatchEvent(new Event(CART_EVENT));
}

function subscribeNoop() {
  return () => {};
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeToCart,
    getStoredCartSnapshot,
    getServerCartSnapshot
  );
  const isHydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    (
      productId: string,
      quantity = 1,
      blouseStitching: CartItem["blouseStitching"] = "Unstitched blouse piece",
      showDrawer = true
    ) => {
      if (!VALID_PRODUCT_IDS.has(productId) || quantity <= 0) {
        return;
      }
      const current = getStoredCartSnapshot();
      const existingIndex = current.findIndex(
        (item) => item.productId === productId
      );
      if (existingIndex >= 0) {
        const next = current.map((item, idx) =>
          idx === existingIndex
            ? {
                ...item,
                quantity: Math.min(10, item.quantity + quantity),
                blouseStitching,
              }
            : item
        );
        writeStoredCart(next);
      } else {
        writeStoredCart([
          ...current,
          { productId, quantity: Math.min(10, quantity), blouseStitching },
        ]);
      }
      if (showDrawer) {
        setIsDrawerOpen(true);
      }
    },
    []
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const current = getStoredCartSnapshot();
    if (quantity <= 0) {
      writeStoredCart(current.filter((item) => item.productId !== productId));
      return;
    }
    const clamped = Math.min(10, quantity);
    writeStoredCart(
      current.map((item) =>
        item.productId === productId ? { ...item, quantity: clamped } : item
      )
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    const current = getStoredCartSnapshot();
    writeStoredCart(current.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    writeStoredCart(EMPTY_CART);
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotalInr = useMemo(
    () =>
      items.reduce((sum, item) => {
        const product = PRODUCT_MAP.get(item.productId);
        return sum + (product ? product.priceInr * item.quantity : 0);
      }, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      subtotalInr,
      isHydrated,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      itemCount,
      subtotalInr,
      isHydrated,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
