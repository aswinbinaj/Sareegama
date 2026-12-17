import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-[var(--color-background)] border-t border-[var(--color-border)]/65">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-10 sm:py-16 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <Image
              src="/images/brand/logo.webp"
              alt="Sareegamaa emblem"
              width={44}
              height={44}
              loading="lazy"
              className="w-[42px] h-[42px] rounded-full object-cover border border-[var(--color-border)]/60"
            />
            <div>
              <p className="font-serif text-[21px] text-[var(--color-primary)] leading-none">
                Sareegamaa
              </p>
              <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                Sounds of Sarees
              </p>
            </div>
          </div>
          <p className="mt-3.5 font-serif text-[16px] leading-[1.6] text-[var(--color-text-muted)] max-w-[300px]">
            Curated handloom silk and Gadwal sico sarees celebrating rhythm,
            colour, and enduring Indian craft.
          </p>
        </div>

        <div>
          <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
            Explore
          </p>
          <ul className="mt-3 space-y-2.5 font-serif text-[16px] text-[var(--color-text)]">
            <li>
              <Link
                href="/collection"
                prefetch={false}
                className="hover:text-[var(--color-primary)] transition-colors"
              >
                The Signature Edit
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                prefetch={false}
                className="hover:text-[var(--color-primary)] transition-colors"
              >
                Our Story
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                prefetch={false}
                className="hover:text-[var(--color-primary)] transition-colors"
              >
                Contact &amp; Atelier
              </Link>
            </li>
            <li>
              <Link
                href="/cart"
                prefetch={false}
                className="hover:text-[var(--color-primary)] transition-colors"
              >
                Shopping Bag
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
            Policies
          </p>
          <ul className="mt-3 space-y-2.5 font-serif text-[15.5px] text-[var(--color-text-muted)]">
            <li>Pure handloom provenance</li>
            <li>Muslin care wrap included</li>
            <li>Unboxing video required</li>
            <li>No returns or COD</li>
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
            Concierge
          </p>
          <ul className="mt-3 space-y-2 font-serif text-[16px] text-[var(--color-text)]">
            <li>WhatsApp: +91 99959 96455</li>
            <li>concierge@sareegamaa.in</li>
            <li>
              <a
                href="https://www.instagram.com/saree.gamaa/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-primary)] hover:underline underline-offset-4"
              >
                Instagram @saree.gamaa
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--color-border)]/45 py-5 px-5 md:px-8">
        <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center font-sans text-[11.5px] leading-relaxed tracking-[0.04em] text-[var(--color-text-muted)]">
          <p>&copy; 2026 Sareegamaa — Sounds of Sarees. All rights reserved.</p>
          <a
            href="https://storebase.in/landing"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--color-primary)] transition-colors"
          >
            Powered by{" "}
            <span className="font-medium text-[var(--color-text)]">
              StoreBase.IN
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
