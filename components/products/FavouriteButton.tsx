"use client";

import { Heart } from "lucide-react";
import { useFavourites } from "@/hooks/useFavourites";

interface FavouriteButtonProps {
  productId: string;
  productTitle: string;
}

export function FavouriteButton({
  productId,
  productTitle,
}: FavouriteButtonProps) {
  const { isFavourite, isHydrated, toggleFavourite } = useFavourites();
  const saved = isHydrated && isFavourite(productId);

  return (
    <button
      type="button"
      onClick={() => toggleFavourite(productId)}
      aria-pressed={saved}
      aria-label={
        saved
          ? `Remove ${productTitle} from favourites`
          : `Save ${productTitle} to favourites`
      }
      className={`mt-2.5 inline-flex items-center gap-1.5 rounded-none border px-2.5 py-1.5 font-sans text-[10.5px] sm:text-[11px] leading-none tracking-[0.02em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] ${
        saved
          ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-[var(--color-white)] hover:bg-[var(--color-primary-dark)]"
          : "bg-transparent border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
      }`}
    >
      <Heart
        size={12}
        strokeWidth={1.6}
        fill={saved ? "currentColor" : "none"}
        aria-hidden="true"
      />
      <span>{saved ? "Saved to favourites" : "Save to favourites"}</span>
    </button>
  );
}
