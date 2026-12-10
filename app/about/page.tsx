import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  title: "About Sareegamaa",
  description:
    "Inspired by the rhythm of classical Indian dance and handloom heritage, discover the story and weaves of Sareegamaa.",
};

const HERITAGE_PILLARS = [
  {
    eyebrow: "01 · THE RHYTHM",
    title: "Named for classical cadence",
    body: "Sareegamaa takes its name from the seven notes of Indian classical music—sa, ri, ga, ma. Like an alaap that unfolds without haste, every saree in our edit is curated for movement, posture, and quiet presence.",
  },
  {
    eyebrow: "02 · THE WEAVE",
    title: "Handloom clusters, direct provenance",
    body: "From pure handloom silk-cotton to Gadwal sico and metallic zari pallus, we curate small-batch sarees directly from weaving families preserving regional technique.",
  },
  {
    eyebrow: "03 · THE DRAPE",
    title: "Designed to be lived in & treasured",
    body: "We resist fleeting seasonal excess in favour of breathable natural weaves, crisp pleat memory, and enduring colour harmonies that honour both morning rituals and evening recitals.",
  },
] as const;

const ATELIER_HIGHLIGHTS = [
  { metric: "Pure Handloom", label: "Silk-cotton & Gadwal sico" },
  { metric: "Small Batch", label: "Intimate curated drops" },
  { metric: "Direct Support", label: "Personal styling via WhatsApp" },
] as const;

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="w-full bg-[var(--color-hero)] py-12 sm:py-18 px-5 text-center border-b border-[var(--color-border)]/50">
        <div className="max-w-[680px] mx-auto flex flex-col items-center">
          <p className="font-sans text-[10.5px] uppercase tracking-[0.24em] text-[var(--color-accent)]">
            OUR HERITAGE &amp; PHILOSOPHY
          </p>
          <h1 className="mt-3.5 font-serif font-normal text-[36px] sm:text-[50px] leading-[1.1] text-[var(--color-primary)]">
            The Rhythm of <span className="italic">Indian Drapes</span>
          </h1>
          <p className="mt-4 font-serif text-[16.5px] sm:text-[18.5px] leading-[1.65] text-[var(--color-text)] max-w-[540px]">
            Inspired by the rhythm of classical dance and the beauty of Indian
            textiles, Sareegamaa celebrates the timeless joy of wearing a saree.
          </p>
        </div>
      </section>

      <section className="w-full bg-[var(--color-background)] border-b border-[var(--color-border)]/55">
        <div className="max-w-[1160px] mx-auto px-[15px] md:px-8 py-6 grid grid-cols-1 sm:grid-cols-3 gap-5 text-center">
          {ATELIER_HIGHLIGHTS.map((item) => (
            <div key={item.metric}>
              <p className="font-serif text-[22px] text-[var(--color-primary)]">
                {item.metric}
              </p>
              <p className="mt-0.5 font-sans text-[10.5px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-[15px] md:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-6">
            <div className="relative w-full aspect-[3/4] overflow-hidden rounded-sm border border-[var(--color-border)]/55">
              <Image
                src="/images/about/atelier.webp"
                alt="Close-up drape of a dual-tone emerald teal and royal blue Sareegamaa saree with gold zari pallu"
                fill
                preload={true}
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="md:col-span-6">
            <p className="font-sans text-[10.5px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
              FOUNDED BY SOWBHAGYA VENKITESH
            </p>
            <h2 className="mt-2.5 font-serif font-normal text-[30px] sm:text-[36px] leading-[1.15] text-[var(--color-primary)]">
              Crafted with stillness, worn with grace
            </h2>
            <p className="mt-4 font-serif text-[16.5px] leading-[1.7] text-[var(--color-text)]">
              Every Sareegamaa piece begins with unhurried dialogue at the loom.
              We look at how a border catches natural daylight, how the pallu
              settles over a shoulder during movement, and how contrast colours
              converse without shouting.
            </p>
            <p className="mt-3.5 font-serif text-[16.5px] leading-[1.7] text-[var(--color-text)]">
              Rather than holding vast seasonal inventories, we present intimate
              editions of handloom sarees—each documented for weave origin, yarn
              blend, and traditional care.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/collection"
                className="inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-white)] font-sans text-[10.5px] uppercase tracking-[0.2em] px-7 py-3.5 transition-colors"
              >
                Explore the edit
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[var(--color-border)] hover:border-[var(--color-primary)] text-[var(--color-primary)] font-sans text-[10.5px] uppercase tracking-[0.2em] px-7 py-3.5 transition-colors"
              >
                Connect with concierge
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[var(--color-primary)] text-[var(--color-white)] py-14 sm:py-20 px-5">
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {HERITAGE_PILLARS.map((pillar) => (
            <article
              key={pillar.eyebrow}
              className="border-t border-[var(--color-white)]/25 pt-5"
            >
              <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[var(--color-hero)]/85">
                {pillar.eyebrow}
              </p>
              <h3 className="mt-2.5 font-serif font-normal text-[24px] leading-[1.2] text-[var(--color-white)]">
                {pillar.title}
              </h3>
              <p className="mt-3 font-serif text-[15.5px] leading-[1.68] text-[var(--color-white)]/90">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
