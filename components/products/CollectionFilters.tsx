"use client";

import { COLLECTION_FILTERS } from "@/data/products";
import { useFavourites } from "@/hooks/useFavourites";
import type { FilterCategory } from "@/types/product";

export function CollectionFilters() {
  const { activeFilter, setActiveFilter } = useFavourites();

  return (
    <div
      role="group"
      aria-label="Filter sarees by category"
      className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 px-[15px]"
    >
      {COLLECTION_FILTERS.map((filter) => {
        const isActive = activeFilter === filter.id;
        const isFavouritesTab = filter.id === "favourites";

        return (
          <div key={filter.id} className="contents">
            {isFavouritesTab ? (
              <span className="basis-full h-0 sm:hidden" aria-hidden="true" />
            ) : null}
            <button
              type="button"
              onClick={() => setActiveFilter(filter.id as FilterCategory)}
              aria-pressed={isActive}
              className={`rounded-full border px-4 sm:px-5 py-2 font-sans text-[10.5px] sm:text-[11px] leading-none tracking-[0.06em] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] ${
                isActive
                  ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-[var(--color-white)]"
                  : "bg-[var(--color-white)]/55 border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              }`}
            >
              {filter.label}
            </button>
          </div>
        );
      })}
    </div>
  );
}
