import type { Metadata } from "next";
import { CheckoutView } from "@/components/cart/CheckoutView";
import { SiteShell } from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  title: "Checkout Preview",
  description:
    "Complete your simulated Sareegamaa saree order in this boutique checkout preview.",
};

export default function CheckoutPage() {
  return (
    <SiteShell>
      <section className="w-full bg-[var(--color-hero)] py-10 sm:py-14 px-5 text-center">
        <div className="max-w-[620px] mx-auto">
          <p className="font-sans text-[10.5px] uppercase tracking-[0.24em] text-[var(--color-accent)]">
            BOUTIQUE PREVIEW
          </p>
          <h1 className="mt-2.5 font-serif font-normal text-[34px] sm:text-[44px] leading-[1.12] text-[var(--color-primary)]">
            Editorial <span className="italic">Checkout</span>
          </h1>
        </div>
      </section>

      <section className="max-w-[1120px] mx-auto px-[15px] md:px-8 py-10 sm:py-16">
        <CheckoutView />
      </section>
    </SiteShell>
  );
}
