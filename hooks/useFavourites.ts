"use client";

import { useContext } from "react";
import { FavouritesContext } from "@/components/providers/FavouritesProvider";

/**
 * Access shared favourites and active collection filter state.
 */
export function useFavourites() {
  const context = useContext(FavouritesContext);
  if (!context) {
    throw new Error("useFavourites must be used within a FavouritesProvider");
  }
  return context;
}
