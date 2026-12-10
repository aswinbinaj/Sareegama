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
import type { FilterCategory } from "@/types/product";

const STORAGE_KEY = "sareegamaa_favourites_v1";
const FAVOURITES_EVENT = "sareegamaa:favourites-changed";
const VALID_PRODUCT_IDS = new Set(SIGNATURE_PRODUCTS.map((p) => p.id));
const EMPTY_FAVOURITES: string[] = [];

interface FavouritesContextValue {
  favouriteIds: string[];
  favouritesCount: number;
  isHydrated: boolean;
  activeFilter: FilterCategory;
  setActiveFilter: (filter: FilterCategory) => void;
  isFavourite: (productId: string) => boolean;
  toggleFavourite: (productId: string) => void;
  openFavouritesAndScroll: () => void;
  scrollToSection: (sectionId: string) => void;
}

export const FavouritesContext = createContext<FavouritesContextValue | null>(
  null
);

let cachedRaw: string | null = null;
let cachedParsed: string[] = EMPTY_FAVOURITES;

function getStoredFavouritesSnapshot(): string[] {
  if (typeof window === "undefined") {
    return EMPTY_FAVOURITES;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedParsed;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_FAVOURITES;
      return cachedParsed;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedParsed = EMPTY_FAVOURITES;
      return cachedParsed;
    }
    cachedParsed = parsed.filter(
      (id): id is string => typeof id === "string" && VALID_PRODUCT_IDS.has(id)
    );
    return cachedParsed;
  } catch {
    return EMPTY_FAVOURITES;
  }
}

function getServerFavouritesSnapshot(): string[] {
  return EMPTY_FAVOURITES;
}

function subscribeToFavourites(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      callback();
    }
  };
  const handleCustom = () => callback();

  window.addEventListener("storage", handleStorage);
  window.addEventListener(FAVOURITES_EVENT, handleCustom);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(FAVOURITES_EVENT, handleCustom);
  };
}

function writeStoredFavourites(ids: string[]) {
  if (typeof window === "undefined") {
    return;
  }
  const serialized = JSON.stringify(ids);
  cachedRaw = serialized;
  cachedParsed = ids;
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota or private-browsing write failures.
  }
  window.dispatchEvent(new Event(FAVOURITES_EVENT));
}

function subscribeNoop() {
  return () => {};
}

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const favouriteIds = useSyncExternalStore(
    subscribeToFavourites,
    getStoredFavouritesSnapshot,
    getServerFavouritesSnapshot
  );
  const isHydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const toggleFavourite = useCallback((productId: string) => {
    if (!VALID_PRODUCT_IDS.has(productId)) {
      return;
    }
    const current = getStoredFavouritesSnapshot();
    const next = current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId];
    writeStoredFavourites(next);
  }, []);

  const isFavourite = useCallback(
    (productId: string) => favouriteIds.includes(productId),
    [favouriteIds]
  );

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) {
      return;
    }
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  const openFavouritesAndScroll = useCallback(() => {
    setActiveFilter("favourites");
    scrollToSection("signature-edit");
  }, [scrollToSection]);

  const value = useMemo<FavouritesContextValue>(
    () => ({
      favouriteIds,
      favouritesCount: favouriteIds.length,
      isHydrated,
      activeFilter,
      setActiveFilter,
      isFavourite,
      toggleFavourite,
      openFavouritesAndScroll,
      scrollToSection,
    }),
    [
      favouriteIds,
      isHydrated,
      activeFilter,
      isFavourite,
      toggleFavourite,
      openFavouritesAndScroll,
      scrollToSection,
    ]
  );

  return (
    <FavouritesContext.Provider value={value}>
      {children}
    </FavouritesContext.Provider>
  );
}
