"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useFavourites } from "@/hooks/useFavourites";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    favouritesCount,
    isHydrated: favHydrated,
    setActiveFilter,
    openFavouritesAndScroll,
  } = useFavourites();
  const { itemCount, isHydrated: cartHydrated, openDrawer } = useCart();

  const handleFavouritesClick = () => {
    if (pathname === "/") {
      openFavouritesAndScroll();
      return;
    }
    setActiveFilter("favourites");
    router.push("/collection");
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--color-background)]/95 backdrop-blur-md border-b border-[var(--color-border)]/50">
      <div className="max-w-[1320px] mx-auto px-4 md:px-8">
        {/* Desktop 3-zone luxury bar */}
        <div className="hidden md:grid grid-cols-3 items-center h-[76px]">
          <Link
            href="/"
            aria-label="Sareegamaa home"
            className="inline-flex items-center gap-3 justify-self-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
          >
            <Image
              src="/images/brand/logo.webp"
              alt="Sareegamaa circular emblem"
              width={44}
              height={44}
              preload={true}
              className="w-[42px] h-[42px] rounded-full object-cover border border-[var(--color-border)]/70"
            />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[22px] tracking-[0.02em] text-[var(--color-primary)]">
                Sareegamaa
              </span>
              <span className="mt-1 font-sans text-[9.5px] uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                Sounds of Sarees
              </span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="justify-self-center">
            <ul className="flex items-center gap-9 font-sans text-[11px] uppercase tracking-[0.18em] text-[var(--color-text)]">
              <li>
                <Link
                  href="/collection"
                  onClick={() => setActiveFilter("all")}
                  className={`py-1 hover:text-[var(--color-primary)] transition-colors ${
                    pathname.startsWith("/collection") ||
                    pathname.startsWith("/products")
                      ? "text-[var(--color-primary)] underline underline-offset-8"
                      : ""
                  }`}
                >
                  Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className={`py-1 hover:text-[var(--color-primary)] transition-colors ${
                    pathname === "/about"
                      ? "text-[var(--color-primary)] underline underline-offset-8"
                      : ""
                  }`}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className={`py-1 hover:text-[var(--color-primary)] transition-colors ${
                    pathname === "/contact"
                      ? "text-[var(--color-primary)] underline underline-offset-8"
                      : ""
                  }`}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="justify-self-end flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.14em] text-[var(--color-text)]">
            <button
              type="button"
              onClick={handleFavouritesClick}
              aria-label={`View favourites (${favHydrated ? favouritesCount : 0} saved)`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)]/70 hover:border-[var(--color-primary)] px-3.5 py-1.5 uppercase tracking-[0.14em] cursor-pointer hover:text-[var(--color-primary)] transition-colors"
            >
              <Heart size={13} strokeWidth={1.6} aria-hidden="true" />
              <span className="tabular-nums">
                {favHydrated ? favouritesCount : 0}
              </span>
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping bag (${cartHydrated ? itemCount : 0} items)`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-white)] px-4 py-1.5 uppercase tracking-[0.14em] cursor-pointer transition-colors"
            >
              <ShoppingBag size={13} strokeWidth={1.6} aria-hidden="true" />
              <span>Bag</span>
              <span className="tabular-nums">
                ({cartHydrated ? itemCount : 0})
              </span>
            </button>
          </div>
        </div>

        {/* Mobile readable compact bar */}
        <div className="md:hidden py-2.5 flex flex-col gap-2">
          <div className="w-full flex items-center justify-between gap-2">
            <Link
              href="/"
              aria-label="Sareegamaa home"
              className="inline-flex items-center gap-2.5 min-w-0"
            >
              <Image
                src="/images/brand/logo.webp"
                alt="Sareegamaa circular emblem"
                width={40}
                height={40}
                preload={true}
                className="w-[38px] h-[38px] rounded-full object-cover border border-[var(--color-border)]/60 shrink-0"
              />
              <span className="flex flex-col leading-none text-left min-w-0">
                <span className="font-serif text-[20px] text-[var(--color-primary)] truncate">
                  Sareegamaa
                </span>
                <span className="mt-1 font-sans text-[9.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)] truncate">
                  Sounds of Sarees
                </span>
              </span>
            </Link>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleFavouritesClick}
                aria-label={`View favourites (${favHydrated ? favouritesCount : 0} saved)`}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--color-border)]/80 min-h-[34px] px-3 font-sans text-[11px] text-[var(--color-text)] cursor-pointer"
              >
                <Heart size={12} strokeWidth={1.6} aria-hidden="true" />
                <span className="tabular-nums">
                  {favHydrated ? favouritesCount : 0}
                </span>
              </button>
              <button
                type="button"
                onClick={openDrawer}
                aria-label={`Open shopping bag (${cartHydrated ? itemCount : 0} items)`}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--color-primary)] text-[var(--color-white)] min-h-[34px] px-3.5 font-sans text-[11px] uppercase tracking-[0.1em] cursor-pointer"
              >
                <ShoppingBag size={12} strokeWidth={1.6} aria-hidden="true" />
                <span className="tabular-nums">
                  {cartHydrated ? itemCount : 0}
                </span>
              </button>
            </div>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="w-full border-t border-[var(--color-border)]/45 pt-2"
          >
            <ul className="flex items-center justify-center gap-6 font-sans text-[11.5px] uppercase tracking-[0.15em] text-[var(--color-text)]">
              <li>
                <Link
                  href="/collection"
                  onClick={() => setActiveFilter("all")}
                  className={`inline-block py-1 ${
                    pathname.startsWith("/collection") ||
                    pathname.startsWith("/products")
                      ? "text-[var(--color-primary)] underline underline-offset-4"
                      : ""
                  }`}
                >
                  Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className={`inline-block py-1 ${
                    pathname === "/about"
                      ? "text-[var(--color-primary)] underline underline-offset-4"
                      : ""
                  }`}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className={`inline-block py-1 ${
                    pathname === "/contact"
                      ? "text-[var(--color-primary)] underline underline-offset-4"
                      : ""
                  }`}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
