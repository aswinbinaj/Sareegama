"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { getProductById } from "@/data/products";
import { useCart } from "@/hooks/useCart";
import { formatInr } from "@/lib/format";

export function CartDrawer() {
  const {
    items,
    itemCount,
    subtotalInr,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag drawer"
    >
      <div
        className="fixed inset-0 bg-[#231410]/45 backdrop-blur-[2px] transition-opacity"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-[420px] h-full bg-[var(--color-background)] border-l border-[var(--color-border)] flex flex-col shadow-2xl">
        <div className="px-6 py-5 border-b border-[var(--color-border)]/65 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag
              size={16}
              strokeWidth={1.6}
              className="text-[var(--color-primary)]"
              aria-hidden="true"
            />
            <h2 className="font-serif text-[23px] text-[var(--color-primary)] leading-none">
              Your Bag{" "}
              <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                ({itemCount})
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping bag"
            className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-[var(--color-border)]/70 text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer"
          >
            <X size={15} strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[var(--color-border)]/50">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-serif text-[22px] text-[var(--color-primary)]">
                Your bag is empty
              </p>
              <p className="mt-2 font-serif text-[15px] text-[var(--color-text-muted)] max-w-[260px]">
                Select any handloom saree from The Signature Edit to begin.
              </p>
              <Link
                href="/collection"
                onClick={closeDrawer}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-white)] font-sans text-[10.5px] uppercase tracking-[0.18em] px-6 py-3 transition-colors"
              >
                <span>Browse Collection</span>
                <ArrowRight size={13} strokeWidth={1.6} />
              </Link>
            </div>
          ) : (
            items.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;

              return (
                <div key={item.productId} className="py-4 flex gap-4">
                  <Link
                    href={`/products/${product.id}`}
                    onClick={closeDrawer}
                    className="relative w-20 aspect-[3/4] shrink-0 overflow-hidden rounded-sm border border-[var(--color-border)]/50"
                  >
                    <Image
                      src={product.image}
                      alt={product.alt}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-[18px] leading-snug text-[var(--color-primary)] truncate">
                        <Link
                          href={`/products/${product.id}`}
                          onClick={closeDrawer}
                          className="hover:underline underline-offset-4"
                        >
                          {product.title}
                        </Link>
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        aria-label={`Remove ${product.title}`}
                        className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] p-1 cursor-pointer"
                      >
                        <Trash2 size={13} strokeWidth={1.6} />
                      </button>
                    </div>

                    <p className="mt-0.5 font-sans text-[10px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                      {item.blouseStitching}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[var(--color-border)]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                          aria-label={`Decrease ${product.title} quantity`}
                          className="w-7 h-7 inline-flex items-center justify-center text-[var(--color-text)] hover:text-[var(--color-primary)] cursor-pointer"
                        >
                          <Minus size={11} strokeWidth={1.6} />
                        </button>
                        <span className="w-6 text-center font-sans text-[11px] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                          aria-label={`Increase ${product.title} quantity`}
                          className="w-7 h-7 inline-flex items-center justify-center text-[var(--color-text)] hover:text-[var(--color-primary)] cursor-pointer"
                        >
                          <Plus size={11} strokeWidth={1.6} />
                        </button>
                      </div>

                      <span className="font-serif text-[16px] text-[var(--color-text)] tabular-nums">
                        {formatInr(product.priceInr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 ? (
          <div className="p-6 border-t border-[var(--color-border)]/70 bg-[var(--color-hero)]/35 space-y-3">
            <div className="flex justify-between items-baseline">
              <span className="font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                Subtotal
              </span>
              <span className="font-serif text-[23px] text-[var(--color-primary)] tabular-nums">
                {formatInr(subtotalInr)}
              </span>
            </div>
            <p className="font-sans text-[10.5px] text-[var(--color-text-muted)]">
              Complimentary muslin storage cover &amp; insured shipping included.
            </p>
            <div className="pt-1 grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center rounded-full border border-[var(--color-border)] hover:border-[var(--color-primary)] text-[var(--color-text)] hover:text-[var(--color-primary)] font-sans text-[10.5px] uppercase tracking-[0.16em] py-3 transition-colors"
              >
                View Bag
              </Link>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-white)] font-sans text-[10.5px] uppercase tracking-[0.16em] py-3 transition-colors"
              >
                <span>Checkout</span>
                <ArrowRight size={12} strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
