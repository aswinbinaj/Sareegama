import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";
import { SIGNATURE_PRODUCTS, getProductById } from "@/data/products";
import { formatInr } from "@/lib/format";

export function generateStaticParams() {
  return SIGNATURE_PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Saree Not Found",
    };
  }

  return {
    title: product.title,
    description: `${product.title} — ${product.subtitle}. ${product.description}`,
    openGraph: {
      title: `${product.title} | Sareegamaa`,
      description: product.description,
      images: [
        {
          url: product.image,
          width: 720,
          height: 960,
          alt: product.alt,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = SIGNATURE_PRODUCTS.filter(
    (item) => item.id !== product.id
  ).slice(0, 4);

  const specTiles = [
    { label: "Weave Origin", value: product.weaveOrigin },
    { label: "Fabric", value: product.fabric },
    { label: "Dimensions", value: product.lengthDetails },
    { label: "Blouse Included", value: product.blouseDetails },
  ];

  return (
    <SiteShell>
      <div className="max-w-[1320px] mx-auto px-[15px] md:px-8 pt-6 pb-16 sm:pt-10 sm:pb-24">
        <nav
          aria-label="Breadcrumb"
          className="font-sans text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]"
        >
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 leading-relaxed">
            <li>
              <Link href="/" className="hover:text-[var(--color-primary)]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/collection"
                className="hover:text-[var(--color-primary)]"
              >
                Collection
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-[var(--color-primary)]">{product.title}</li>
          </ol>
        </nav>

        <div className="mt-7 sm:mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="md:col-span-6 md:sticky md:top-24">
            <div className="relative w-full aspect-[3/4] overflow-hidden rounded-sm border border-[var(--color-border)]/50">
              <Image
                src={product.image}
                alt={product.alt}
                fill
                preload={true}
                fetchPriority="high"
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            <p className="mt-2.5 font-sans text-[11.5px] tracking-[0.02em] text-[var(--color-text-muted)]">
              {product.modelNote}
            </p>
          </div>

          <div className="md:col-span-6">
            <p className="font-sans text-[10.5px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
              {product.subtitle}
            </p>

            <h1 className="mt-2.5 font-serif font-normal text-[34px] sm:text-[42px] leading-[1.1] text-[var(--color-primary)]">
              {product.title}
            </h1>

            <p className="mt-3 font-serif text-[24px] text-[var(--color-text)]">
              {formatInr(product.priceInr)}
              <span className="ml-2.5 font-sans text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                Inclusive of taxes
              </span>
            </p>

            <p className="mt-5 font-serif text-[17px] leading-[1.65] text-[var(--color-text)]">
              {product.description}
            </p>

            <ProductDetailClient
              productId={product.id}
              productTitle={product.title}
            />

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {specTiles.map((tile) => (
                <div
                  key={tile.label}
                  className="rounded-sm border border-[var(--color-border)]/65 bg-[var(--color-white)]/45 p-3.5"
                >
                  <p className="font-sans text-[10.5px] uppercase tracking-[0.16em] text-[var(--color-accent)]">
                    {tile.label}
                  </p>
                  <p className="mt-1 font-serif text-[15.5px] leading-[1.4] text-[var(--color-text)]">
                    {tile.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--color-border)]/70">
              <h2 className="font-sans text-[10.5px] uppercase tracking-[0.2em] text-[var(--color-primary)]">
                Craft &amp; Provenance
              </h2>
              <ul className="mt-3 space-y-2 font-serif text-[15.5px] leading-[1.55] text-[var(--color-text)]">
                {product.craftNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="text-[var(--color-accent)] mt-0.5"
                    >
                      &mdash;
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--color-border)]/70">
              <p className="font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                Care &amp; Atelier Notes
              </p>
              <p className="mt-1.5 font-serif text-[15px] text-[var(--color-text)]">
                {product.careInstructions} No returns, exchanges, or COD;
                unboxing video is mandatory for transit support.
              </p>
            </div>
          </div>
        </div>

        <section
          aria-labelledby="related-sarees-heading"
          className="mt-16 sm:mt-24 pt-12 border-t border-[var(--color-border)]/70"
        >
          <div className="text-center">
            <p className="font-sans text-[10.5px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
              CONTINUE EXPLORING
            </p>
            <h2
              id="related-sarees-heading"
              className="mt-2.5 font-serif font-normal text-[28px] sm:text-[34px] text-[var(--color-primary)]"
            >
              More from The Signature Edit
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-[12px] gap-y-8 md:grid-cols-4 md:gap-x-7">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
