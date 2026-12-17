"use client";

import { COLLECTION_FILTERS } from "@/data/products";
import { useFavourites } from "@/hooks/useFavourites";
import type { FilterCategory } from "@/types/product";

export function CollectionFilters() {
  const { activeFilter, setActiveFilter } = useFavourites();

  return (
    <div className="mt-7 sm:mt-8 max-w-[1140px] mx-auto">
      <div
        role="group"
        aria-label="Filter sarees by category"
        className="flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-2 sm:gap-2.5 overflow-x-auto sm:overflow-visible no-scrollbar px-4 py-1"
      >
        {COLLECTION_FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;

          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id as FilterCategory)}
              aria-pressed={isActive}
              className={`shrink-0 rounded-full border px-4 py-2.5 sm:py-2 font-sans text-[11px] leading-none tracking-[0.03em] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] ${
                isActive
                  ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-[var(--color-white)]"
                  : "bg-[var(--color-white)]/65 border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
      <p className="sm:hidden mt-1.5 px-4 text-center font-sans text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
        Swipe categories &rarr;
      </p>
    </div>
  );
}
