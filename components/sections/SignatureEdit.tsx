import { CollectionFilters } from "@/components/products/CollectionFilters";
import { ProductGrid } from "@/components/products/ProductGrid";

export function SignatureEdit() {
  return (
    <section
      id="signature-edit"
      aria-labelledby="signature-edit-heading"
      className="w-full bg-[var(--color-background)] pt-14 pb-16 sm:pt-20 sm:pb-24 scroll-mt-4"
    >
      <div className="max-w-[640px] mx-auto px-5 text-center">
        <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[var(--color-accent)]">
          CURATED WITH LOVE
        </p>

        <h2
          id="signature-edit-heading"
          className="mt-3 font-serif font-normal text-[30px] sm:text-[38px] md:text-[42px] leading-[1.15] text-[var(--color-primary)]"
        >
          The Signature Edit
        </h2>

        <p className="mt-2.5 font-serif text-[16px] sm:text-[18px] leading-[1.5] text-[var(--color-text)]">
          Discover the colours of Sareegamaa.
        </p>
      </div>

      <CollectionFilters />
      <ProductGrid />
    </section>
  );
}
