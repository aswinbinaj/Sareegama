import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { CollectionFilters } from "@/components/products/CollectionFilters";
import { ProductGrid } from "@/components/products/ProductGrid";

export const metadata: Metadata = {
  title: "The Signature Edit Collection",
  description:
    "Explore Sareegamaa's curated handloom silk cotton and Gadwal sico sarees.",
};

export default function CollectionPage() {
  return (
    <SiteShell>
      <section className="w-full bg-[var(--color-hero)] py-12 sm:py-16 px-5 text-center border-b border-[var(--color-border)]/50">
        <div className="max-w-[660px] mx-auto">
          <p className="font-sans text-[10.5px] uppercase tracking-[0.24em] text-[var(--color-accent)]">
            CURATED WITH LOVE
          </p>
          <h1 className="mt-3 font-serif font-normal text-[36px] sm:text-[48px] leading-[1.1] text-[var(--color-primary)]">
            The Signature <span className="italic">Edit</span>
          </h1>
          <p className="mt-3.5 font-serif text-[16px] sm:text-[18px] leading-[1.6] text-[var(--color-text)]">
            Explore Mangalgiri patt, Maheshwari silk-cotton, Gadwal sico, Silk
            Mark certified soft silk, puremix Kanchipuram, 120 count mul
            cotton, and pure handloom Chanderi weaves.
          </p>
        </div>
      </section>

      <section
        id="signature-edit"
        aria-label="Collection catalogue"
        className="w-full bg-[var(--color-background)] pt-6 pb-16 sm:pt-8 sm:pb-24"
      >
        <CollectionFilters />
        <ProductGrid showToolbar />
      </section>
    </SiteShell>
  );
}
