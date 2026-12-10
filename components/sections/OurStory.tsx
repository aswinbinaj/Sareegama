import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function OurStory() {
  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className="w-full bg-[var(--color-primary)] text-[var(--color-white)] py-16 sm:py-24 px-5 md:px-8 scroll-mt-20"
    >
      <div className="max-w-[1160px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
        <div className="md:col-span-5">
          <div className="relative w-full aspect-[3/4] max-w-[400px] mx-auto overflow-hidden rounded-sm border border-[var(--color-white)]/20">
            <Image
              src="/images/about/atelier.webp"
              alt="Dual-tone emerald teal and royal blue handwoven silk saree in sunlit sandstone room"
              fill
              loading="lazy"
              sizes="(max-width: 767px) 100vw, 40vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-3">
            <Image
              src="/images/brand/logo.webp"
              alt="Sareegamaa circular emblem"
              width={48}
              height={48}
              loading="lazy"
              className="w-[46px] h-[46px] rounded-full object-cover border border-[var(--color-white)]/35"
            />
            <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[var(--color-hero)]/85">
              Our Heritage · Sowbhagya Venkitesh
            </span>
          </div>

          <h2
            id="our-story-heading"
            className="mt-5 font-serif font-normal text-[32px] sm:text-[42px] leading-[1.14] text-[var(--color-white)]"
          >
            &ldquo;Inspired by the rhythm of{" "}
            <span className="italic">classical dance</span> and the beauty of
            Indian textiles.&rdquo;
          </h2>

          <p className="mt-5 font-serif text-[16.5px] sm:text-[18px] leading-[1.7] text-[var(--color-white)]/85 max-w-[540px]">
            Sareegamaa celebrates the timeless joy of wearing a saree—curated in
            small batches directly from handloom weaving clusters across South
            India.
          </p>

          <Link
            href="/about"
            className="group mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-white)]/45 hover:border-[var(--color-white)] hover:bg-[var(--color-white)]/10 px-6 py-3 font-sans text-[10.5px] uppercase tracking-[0.2em] text-[var(--color-white)] transition-all"
          >
            <span>Read our story</span>
            <ArrowRight
              size={13}
              strokeWidth={1.6}
              className="transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
