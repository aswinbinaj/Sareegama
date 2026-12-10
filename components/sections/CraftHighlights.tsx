import { Layers, ShieldCheck, Sparkles, Truck } from "lucide-react";

const CRAFT_HIGHLIGHTS = [
  {
    icon: Sparkles,
    title: "Pure Handloom",
    subtitle: "Mulberry silk cotton & Gadwal sico",
  },
  {
    icon: Layers,
    title: "Authentic Zari",
    subtitle: "Korvai & temple border weaves",
  },
  {
    icon: ShieldCheck,
    title: "Muslin Care",
    subtitle: "Breathable storage wrap included",
  },
  {
    icon: Truck,
    title: "Insured Dispatch",
    subtitle: "Styling & orders via +91 99959 96455",
  },
] as const;

export function CraftHighlights() {
  return (
    <section
      aria-label="Craft highlights"
      className="w-full bg-[var(--color-background)] border-b border-[var(--color-border)]/50"
    >
      <div className="max-w-[1320px] mx-auto px-[15px] md:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
        {CRAFT_HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex items-center gap-3.5">
              <span className="w-9 h-9 rounded-full border border-[var(--color-border)]/80 bg-[var(--color-hero)]/40 inline-flex items-center justify-center shrink-0 text-[var(--color-primary)]">
                <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="font-serif text-[17px] text-[var(--color-primary)] leading-snug">
                  {item.title}
                </p>
                <p className="font-sans text-[10.5px] text-[var(--color-text-muted)] leading-snug mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
