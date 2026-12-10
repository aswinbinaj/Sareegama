import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { CheckoutSteps } from "@/components/cart/CheckoutSteps";
import { SiteShell } from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  title: "Shopping Bag",
  description:
    "Review your selected Sareegamaa handloom sarees and proceed to editorial checkout preview.",
};

export default function CartPage() {
  return (
    <SiteShell>
      <section className="w-full bg-[var(--color-hero)] py-10 sm:py-14 px-5 text-center border-b border-[var(--color-border)]/50">
        <div className="max-w-[620px] mx-auto">
          <p className="font-sans text-[10.5px] uppercase tracking-[0.24em] text-[var(--color-accent)]">
            CURATED SELECTION
          </p>
          <h1 className="mt-2.5 font-serif font-normal text-[34px] sm:text-[44px] leading-[1.12] text-[var(--color-primary)]">
            Shopping <span className="italic">Bag</span>
          </h1>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-[15px] md:px-8 py-10 sm:py-14">
        <CheckoutSteps currentStep={1} />
        <CartView />
      </section>
    </SiteShell>
  );
}
