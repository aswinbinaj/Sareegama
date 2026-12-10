"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useFavourites } from "@/hooks/useFavourites";
import { formatInr } from "@/lib/format";
import type { SareeProduct } from "@/types/product";

interface ProductCardProps {
  product: SareeProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const detailHref = `/products/${product.id}`;
  const { isFavourite, isHydrated, toggleFavourite } = useFavourites();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const saved = isHydrated && isFavourite(product.id);

  const handleQuickAdd = () => {
    addItem(product.id, 1, "Unstitched blouse piece", true);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className="group h-full flex flex-col items-start">
      <div className="relative w-full aspect-[3/4] overflow-hidden rounded-sm bg-[var(--color-hero)]/40">
        <Link
          href={detailHref}
          prefetch={false}
          className="block relative w-full h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
        >
          <Image
            src={product.image}
            alt={product.alt}
            fill
            loading="lazy"
            sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleFavourite(product.id)}
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${product.title} from favourites`
              : `Save ${product.title} to favourites`
          }
          className={`absolute top-2.5 right-2.5 w-8 h-8 inline-flex items-center justify-center rounded-full border backdrop-blur-sm transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] ${
            saved
              ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-[var(--color-white)]"
              : "bg-[var(--color-white)]/90 border-[var(--color-border)]/70 text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          }`}
        >
          <Heart
            size={13}
            strokeWidth={1.6}
            fill={saved ? "currentColor" : "none"}
            aria-hidden="true"
          />
        </button>

        {/* Desktop hover quick-add bar */}
        <div className="hidden md:block absolute inset-x-3 bottom-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--color-white)]/94 hover:bg-[var(--color-primary)] text-[var(--color-primary)] hover:text-[var(--color-white)] backdrop-blur-md border border-[var(--color-border)]/60 py-2.5 font-sans text-[10.5px] uppercase tracking-[0.16em] transition-colors cursor-pointer"
          >
            {added ? (
              <>
                <Check size={12} strokeWidth={1.8} aria-hidden="true" />
                <span>Added to bag</span>
              </>
            ) : (
              <>
                <ShoppingBag size={12} strokeWidth={1.6} aria-hidden="true" />
                <span>Quick add</span>
              </>
            )}
          </button>
        </div>
      </div>

      <p className="mt-3 w-full truncate font-sans text-[10.5px] uppercase tracking-[0.12em] text-[var(--color-accent)]">
        {product.subtitle}
      </p>

      <h3 className="mt-1 font-serif font-normal text-[18px] sm:text-[20px] leading-[1.22] text-[var(--color-primary)]">
        <Link
          href={detailHref}
          prefetch={false}
          className="inline-flex items-center gap-1 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
        >
          <span>{product.title}</span>
          <ArrowUpRight
            size={13}
            strokeWidth={1.5}
            className="opacity-0 -translate-x-0.5 group-hover:opacity-70 group-hover:translate-x-0 transition-all hidden sm:inline"
            aria-hidden="true"
          />
        </Link>
      </h3>

      <p className="mt-1 font-serif text-[16px] text-[var(--color-text)] tabular-nums">
        {formatInr(product.priceInr)}
      </p>

      {/* Mobile aligned quick add button */}
      <div className="mt-auto pt-3 w-full md:hidden">
        <button
          type="button"
          onClick={handleQuickAdd}
          className={`w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2 font-sans text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
            added
              ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-[var(--color-white)]"
              : "bg-transparent border-[var(--color-border)] text-[var(--color-text)] active:border-[var(--color-primary)]"
          }`}
        >
          {added ? (
            <>
              <Check size={12} strokeWidth={1.8} aria-hidden="true" />
              <span>Added</span>
            </>
          ) : (
            <>
              <ShoppingBag size={12} strokeWidth={1.6} aria-hidden="true" />
              <span>Add to bag</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
