"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { getProductById } from "@/data/products";
import { useCart } from "@/hooks/useCart";
import { formatInr } from "@/lib/format";

export function CartView() {
  const { items, subtotalInr, isHydrated, updateQuantity, removeItem } =
    useCart();

  if (!isHydrated) {
    return (
      <div className="py-16 text-center font-serif text-[17px] text-[var(--color-text-muted)]">
        Loading your shopping bag...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-16 px-4 text-center border border-[var(--color-border)]/70">
        <p className="font-sans text-[10.5px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
          SHOPPING BAG
        </p>
        <h2 className="mt-3 font-serif font-normal text-[28px] text-[var(--color-primary)]">
          Your shopping bag is currently empty.
        </h2>
        <p className="mt-2.5 font-serif text-[16px] text-[var(--color-text-muted)] max-w-[420px] mx-auto">
          Explore our curated handloom sarees to select your favourite drapes.
        </p>
        <Link
          href="/collection"
          className="mt-7 inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-white)] font-sans text-[11px] uppercase tracking-[0.2em] px-7 py-3.5 transition-colors"
        >
          Explore The Signature Edit
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 divide-y divide-[var(--color-border)]/70 border-y border-[var(--color-border)]/70">
        {items.map((item) => {
          const product = getProductById(item.productId);
          if (!product) {
            return null;
          }

          return (
            <article
              key={item.productId}
              className="py-6 flex gap-4 sm:gap-6 items-start"
            >
              <Link
                href={`/products/${product.id}`}
                className="relative w-24 sm:w-28 aspect-[3/4] shrink-0 overflow-hidden"
              >
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  sizes="112px"
                  className="object-cover object-center"
                />
              </Link>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-[var(--color-accent)]">
                      {product.subtitle}
                    </p>
                    <h2 className="mt-1 font-serif font-normal text-[20px] sm:text-[22px] text-[var(--color-primary)]">
                      <Link
                        href={`/products/${product.id}`}
                        className="hover:underline underline-offset-4"
                      >
                        {product.title}
                      </Link>
                    </h2>
                  </div>

                  <p className="font-serif text-[18px] text-[var(--color-text)] tabular-nums">
                    {formatInr(product.priceInr * item.quantity)}
                  </p>
                </div>

                <p className="mt-1 font-sans text-[11px] text-[var(--color-text-muted)]">
                  {item.blouseStitching} · {formatInr(product.priceInr)} each
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center border border-[var(--color-border)]">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity - 1)
                      }
                      aria-label={`Decrease quantity of ${product.title}`}
                      className="w-8 h-8 inline-flex items-center justify-center text-[var(--color-text)] hover:text-[var(--color-primary)] cursor-pointer"
                    >
                      <Minus size={12} strokeWidth={1.6} />
                    </button>
                    <span className="w-8 text-center font-sans text-[11px] tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity + 1)
                      }
                      aria-label={`Increase quantity of ${product.title}`}
                      className="w-8 h-8 inline-flex items-center justify-center text-[var(--color-text)] hover:text-[var(--color-primary)] cursor-pointer"
                    >
                      <Plus size={12} strokeWidth={1.6} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.productId)}
                    aria-label={`Remove ${product.title} from bag`}
                    className="inline-flex items-center gap-1.5 font-sans text-[10.5px] uppercase tracking-[0.14em] text-[var(--color-text-muted)] hover:text-[var(--color-primary)] cursor-pointer"
                  >
                    <Trash2 size={12} strokeWidth={1.6} aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <aside className="lg:col-span-4 border border-[var(--color-border)] bg-[var(--color-hero)]/40 p-6 sm:p-7">
        <h2 className="font-serif font-normal text-[24px] text-[var(--color-primary)]">
          Order summary
        </h2>

        <dl className="mt-5 space-y-3 text-[15px] border-b border-[var(--color-border)]/70 pb-5">
          <div className="flex justify-between">
            <dt className="font-serif text-[var(--color-text-muted)]">
              Subtotal
            </dt>
            <dd className="font-serif text-[var(--color-text)] tabular-nums">
              {formatInr(subtotalInr)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="font-serif text-[var(--color-text-muted)]">
              Muslin saree cover &amp; shipping
            </dt>
            <dd className="font-sans text-[11px] uppercase tracking-[0.14em] text-[var(--color-primary)]">
              Complimentary
            </dd>
          </div>
        </dl>

        <div className="mt-4 flex justify-between items-baseline">
          <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[var(--color-text)]">
            Estimated total
          </span>
          <span className="font-serif text-[22px] text-[var(--color-primary)] tabular-nums">
            {formatInr(subtotalInr)}
          </span>
        </div>

        <Link
          href="/checkout"
          className="mt-6 w-full inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-white)] font-sans text-[11px] uppercase tracking-[0.2em] px-6 py-3.5 transition-colors"
        >
          Proceed to checkout
        </Link>

        <Link
          href="/collection"
          className="mt-3 w-full inline-flex items-center justify-center rounded-full border border-[var(--color-border)] hover:border-[var(--color-primary)] text-[var(--color-text)] font-sans text-[10.5px] uppercase tracking-[0.16em] px-6 py-2.5 transition-colors"
        >
          Continue browsing
        </Link>

        <p className="mt-4 font-sans text-[10.5px] leading-relaxed text-[var(--color-text-muted)]">
          Preview checkout flow — no live charges are processed in this edition.
        </p>
      </aside>
    </div>
  );
}
