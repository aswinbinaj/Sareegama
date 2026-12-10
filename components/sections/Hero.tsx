import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="w-full bg-[var(--color-hero)]"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 py-10 sm:py-16 lg:py-24 px-5 sm:px-8 lg:pr-12 flex flex-col items-center lg:items-start justify-center text-center lg:text-left">
          <span className="inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-white)]/70 px-4 py-1.5 font-sans text-[10.5px] uppercase tracking-[0.2em] text-[var(--color-primary)]">
            New Season · Handloom Archive
          </span>

          <h1
            id="hero-heading"
            className="mt-5 font-serif font-normal text-[44px] sm:text-[56px] lg:text-[64px] leading-[1.06] tracking-[-0.015em] text-[var(--color-primary)]"
          >
            Sounds of
            <br />
            <span className="italic">Sarees.</span>
          </h1>

          <p className="mt-4 font-serif text-[17.5px] sm:text-[19px] leading-[1.6] text-[var(--color-text)] max-w-[360px] lg:max-w-[420px]">
            Where every drape finds its rhythm. A celebration of handloom
            colour, authentic zari craft, and timeless grace.
          </p>

          <div className="mt-7 w-full max-w-[260px] sm:max-w-none flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
            <a
              href="#signature-edit"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-white)] font-sans text-[11.5px] uppercase tracking-[0.18em] px-7 py-3.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            >
              <span>Explore the edit</span>
              <ArrowRight
                size={14}
                strokeWidth={1.6}
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <Link
              href="/collection"
              className="inline-flex items-center justify-center rounded-full border border-[var(--color-primary)]/40 hover:border-[var(--color-primary)] bg-[var(--color-white)]/55 hover:bg-[var(--color-white)]/85 text-[var(--color-primary)] font-sans text-[11.5px] uppercase tracking-[0.18em] px-6 py-3.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            >
              View full catalogue
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-[600px] overflow-hidden">
          <Image
            src="/images/hero/hero-saree.webp"
            alt="Close-up handloom dark charcoal and antique gold zari saree weave by Sareegamaa"
            fill
            preload={true}
            fetchPriority="high"
            sizes="(max-width: 1023px) 100vw, 58vw"
            className="object-cover object-center"
          />

          <div className="hidden sm:flex items-center justify-between gap-6 absolute bottom-5 left-5 right-5 lg:right-auto lg:min-w-[340px] bg-[var(--color-white)]/92 backdrop-blur-md border border-[var(--color-border)]/70 p-4 rounded-sm">
            <div>
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-accent)]">
                Featured Weave
              </p>
              <p className="mt-0.5 font-serif text-[18px] text-[var(--color-primary)] leading-tight">
                Midnight &amp; Gold Kanchipuram
              </p>
            </div>
            <Link
              href="/products/midnight-periwinkle"
              className="inline-flex items-center gap-1 font-sans text-[10.5px] uppercase tracking-[0.16em] text-[var(--color-primary)] hover:underline underline-offset-4 shrink-0"
            >
              <span>Inspect</span>
              <ArrowRight size={12} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
