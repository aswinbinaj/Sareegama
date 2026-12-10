"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, MessageCircle, Minus, Plus } from "lucide-react";
import { FavouriteButton } from "@/components/products/FavouriteButton";
import { useCart } from "@/hooks/useCart";
import type { CartItem } from "@/types/product";

interface ProductDetailClientProps {
  productId: string;
  productTitle: string;
}

const BLOUSE_OPTIONS: {
  id: CartItem["blouseStitching"];
  note: string;
}[] = [
  {
    id: "Unstitched blouse piece",
    note: "Included · 0.85m matching weave",
  },
  {
    id: "Custom blouse consultation",
    note: "Tailored measurements via concierge",
  },
];

export function ProductDetailClient({
  productId,
  productTitle,
}: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [blouseStitching, setBlouseStitching] = useState<
    CartItem["blouseStitching"]
  >("Unstitched blouse piece");
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToBag = () => {
    addItem(productId, quantity, blouseStitching, true);
    setJustAdded(true);
  };

  return (
    <div className="mt-7 pt-6 border-t border-[var(--color-border)]/70">
      <div>
        <p className="font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
          Blouse preference
        </p>
        <div
          role="radiogroup"
          aria-label="Blouse preference"
          className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5"
        >
          {BLOUSE_OPTIONS.map((option) => {
            const active = blouseStitching === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  setBlouseStitching(option.id);
                  setJustAdded(false);
                }}
                className={`text-left rounded-sm border p-3.5 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] ${
                  active
                    ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-[var(--color-white)]"
                    : "bg-[var(--color-white)]/40 border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
                }`}
              >
                <span className="block font-sans text-[11px] tracking-[0.04em]">
                  {option.id}
                </span>
                <span
                  className={`block mt-0.5 font-serif text-[13.5px] ${
                    active
                      ? "text-[var(--color-white)]/85"
                      : "text-[var(--color-text-muted)]"
                  }`}
                >
                  {option.note}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-white)]/45">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="w-10 h-11 inline-flex items-center justify-center text-[var(--color-text)] hover:text-[var(--color-primary)] cursor-pointer"
          >
            <Minus size={13} strokeWidth={1.6} />
          </button>
          <span
            aria-live="polite"
            className="w-8 text-center font-sans text-[12px] tabular-nums text-[var(--color-text)]"
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            aria-label="Increase quantity"
            className="w-10 h-11 inline-flex items-center justify-center text-[var(--color-text)] hover:text-[var(--color-primary)] cursor-pointer"
          >
            <Plus size={13} strokeWidth={1.6} />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToBag}
          className="flex-1 min-w-[200px] h-11 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-white)] font-sans text-[11px] uppercase tracking-[0.2em] px-6 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
        >
          {justAdded ? (
            <>
              <Check size={14} strokeWidth={1.8} aria-hidden="true" />
              <span>Added to bag</span>
            </>
          ) : (
            <span>Add to bag</span>
          )}
        </button>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 [&>button]:mt-0 [&>button]:rounded-full [&>button]:px-3.5">
          <FavouriteButton productId={productId} productTitle={productTitle} />
          <a
            href={`https://wa.me/919995996455?text=${encodeURIComponent(
              `Hello Sareegamaa, I would like to inquire about "${productTitle}".`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] hover:border-[var(--color-primary)] px-3.5 py-1.5 font-sans text-[10.5px] sm:text-[11px] leading-none text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
          >
            <MessageCircle size={12} strokeWidth={1.6} aria-hidden="true" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>

        {justAdded ? (
          <Link
            href="/cart"
            className="font-sans text-[11px] uppercase tracking-[0.16em] text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-primary-dark)]"
          >
            Proceed to bag &rarr;
          </Link>
        ) : null}
      </div>
    </div>
  );
}
