"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { SIGNATURE_PRODUCTS } from "@/data/products";
import { useFavourites } from "@/hooks/useFavourites";

type SortMode = "featured" | "price-asc" | "price-desc";

interface ProductGridProps {
  showToolbar?: boolean;
}

export function ProductGrid({ showToolbar = false }: ProductGridProps) {
  const { activeFilter, setActiveFilter, favouriteIds, isHydrated } =
    useFavourites();
  const [sortMode, setSortMode] = useState<SortMode>("featured");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    let base = [...SIGNATURE_PRODUCTS];

    if (activeFilter === "favourites") {
      if (!isHydrated) {
        return [];
      }
      const savedSet = new Set(favouriteIds);
      base = base.filter((product) => savedSet.has(product.id));
    } else if (activeFilter !== "all") {
      base = base.filter((product) =>
        product.filterCategories.includes(activeFilter)
      );
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      base = base.filter(
        (product) =>
          product.title.toLowerCase().includes(q) ||
          product.subtitle.toLowerCase().includes(q) ||
          product.collectionCategory.toLowerCase().includes(q) ||
          product.fabric.toLowerCase().includes(q) ||
          product.weaveOrigin.toLowerCase().includes(q)
      );
    }

    if (sortMode === "price-asc") {
      base.sort((a, b) => a.priceInr - b.priceInr);
    } else if (sortMode === "price-desc") {
      base.sort((a, b) => b.priceInr - a.priceInr);
    }

    return base;
  }, [activeFilter, favouriteIds, isHydrated, searchQuery, sortMode]);

  if (activeFilter === "favourites" && filteredProducts.length === 0 && !searchQuery) {
    return (
      <div className="mt-12 sm:mt-14 px-6 py-12 text-center max-w-[520px] mx-auto rounded-sm border border-[var(--color-border)]/70 bg-[var(--color-white)]/45">
        <p className="font-serif text-[19px] sm:text-[21px] text-[var(--color-text)]">
          Your favourite sarees will appear here.
        </p>
        <button
          type="button"
          onClick={() => setActiveFilter("all")}
          className="mt-5 inline-flex items-center justify-center rounded-full border border-[var(--color-border)] hover:border-[var(--color-primary)] px-6 py-2.5 font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-[var(--color-primary)] transition-colors cursor-pointer"
        >
          View full collection
        </button>
      </div>
    );
  }

  return (
    <div className="mt-8 sm:mt-10 w-full max-w-[1320px] mx-auto px-[15px] md:px-8">
      {showToolbar ? (
        <div className="mb-7 pb-4 border-b border-[var(--color-border)]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          <div className="relative flex-1 max-w-[340px]">
            <Search
              size={14}
              strokeWidth={1.6}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Mangalgiri, Gadwal, Chanderi..."
              aria-label="Search sarees"
              className="w-full rounded-full border border-[var(--color-border)] bg-[var(--color-white)]/60 pl-9 pr-4 py-2 font-sans text-[11.5px] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/75 focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <p className="font-sans text-[10.5px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "drape" : "drapes"}
            </p>

            <label className="inline-flex items-center gap-2 font-sans text-[10.5px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
              <span>Sort</span>
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="rounded-full border border-[var(--color-border)] bg-[var(--color-white)]/60 px-3.5 py-1.5 font-sans text-[11px] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>
        </div>
      ) : null}

      {filteredProducts.length === 0 ? (
        <div className="py-12 text-center">
          <p className="font-serif text-[19px] text-[var(--color-text)]">
            No sarees matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="mt-4 rounded-full border border-[var(--color-border)] px-5 py-2 font-sans text-[10.5px] uppercase tracking-[0.16em] text-[var(--color-primary)] cursor-pointer"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-[12px] gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-10 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
