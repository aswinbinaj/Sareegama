"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckoutSteps } from "@/components/cart/CheckoutSteps";
import { getProductById } from "@/data/products";
import { useCart } from "@/hooks/useCart";
import { formatInr } from "@/lib/format";

const PAYMENT_METHODS = [
  { id: "upi", label: "UPI (Preview)", detail: "Google Pay, PhonePe, BHIM" },
  { id: "card", label: "Credit / Debit Card (Preview)", detail: "Visa, Mastercard, RuPay" },
  { id: "cod", label: "Atelier Cash on Delivery (Preview)", detail: "Pay upon white-glove delivery" },
] as const;

interface PlacedOrder {
  orderNumber: string;
  customerName: string;
  email: string;
  city: string;
  paymentLabel: string;
  totalInr: number;
}

export function CheckoutView() {
  const { items, subtotalInr, isHydrated, clearCart } = useCart();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [paymentId, setPaymentId] = useState<string>(PAYMENT_METHODS[0].id);
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  if (!isHydrated) {
    return (
      <div className="py-16 text-center font-serif text-[17px] text-[var(--color-text-muted)]">
        Preparing checkout...
      </div>
    );
  }

  if (placedOrder) {
    return (
      <>
        <CheckoutSteps currentStep={3} />
        <div className="max-w-[640px] mx-auto border border-[var(--color-border)] bg-[var(--color-hero)]/45 p-8 sm:p-11 text-center">
        <p className="font-sans text-[10.5px] uppercase tracking-[0.24em] text-[var(--color-accent)]">
          SIMULATED ORDER CONFIRMED
        </p>
        <h2 className="mt-3 font-serif font-normal text-[32px] sm:text-[38px] text-[var(--color-primary)]">
          Thank you, {placedOrder.customerName}.
        </h2>
        <p className="mt-3 font-sans text-[11px] uppercase tracking-[0.18em] text-[var(--color-text)]">
          Reference: {placedOrder.orderNumber}
        </p>
        <p className="mt-4 font-serif text-[16.5px] leading-[1.65] text-[var(--color-text)]">
          Your preview order ({formatInr(placedOrder.totalInr)} via{" "}
          {placedOrder.paymentLabel}) for delivery to {placedOrder.city} has
          been recorded locally. No real payment was charged.
        </p>
        <p className="mt-2 font-serif text-[15px] text-[var(--color-text-muted)]">
          Confirmation details previewed for {placedOrder.email}.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/collection"
            className="inline-flex items-center justify-center rounded-none bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-white)] font-sans text-[11px] uppercase tracking-[0.2em] px-7 py-3.5 transition-colors"
          >
            Return to collection
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-none border border-[var(--color-border)] hover:border-[var(--color-primary)] text-[var(--color-primary)] font-sans text-[11px] uppercase tracking-[0.2em] px-7 py-3.5 transition-colors"
          >
            Back to home
          </Link>
        </div>
      </div>
      </>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-16 px-4 text-center border border-[var(--color-border)]/70">
        <h2 className="font-serif font-normal text-[28px] text-[var(--color-primary)]">
          Your shopping bag is empty.
        </h2>
        <p className="mt-2.5 font-serif text-[16px] text-[var(--color-text-muted)]">
          Select a saree from The Signature Edit before checking out.
        </p>
        <Link
          href="/collection"
          className="mt-7 inline-flex items-center justify-center rounded-none bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-white)] font-sans text-[11px] uppercase tracking-[0.2em] px-7 py-3.5 transition-colors"
        >
          Browse collection
        </Link>
      </div>
    );
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const chosenMethod =
      PAYMENT_METHODS.find((m) => m.id === paymentId) ?? PAYMENT_METHODS[0];
    const orderNumber = `SRG-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const summary: PlacedOrder = {
      orderNumber,
      customerName: fullName.trim(),
      email: email.trim(),
      city: city.trim(),
      paymentLabel: chosenMethod.label,
      totalInr: subtotalInr,
    };
    clearCart();
    setPlacedOrder(summary);
  };

  return (
    <>
      <CheckoutSteps currentStep={2} />
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
      >
      <div className="lg:col-span-7 space-y-8">
        <div className="border border-[var(--color-border)]/75 p-6 sm:p-8">
          <h2 className="font-serif font-normal text-[24px] text-[var(--color-primary)]">
            Delivery details
          </h2>

          <div className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="checkout-name"
                className="block font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]"
              >
                Full name *
              </label>
              <input
                id="checkout-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Meera Krishnan"
                className="mt-1.5 w-full rounded-none border border-[var(--color-border)] bg-transparent px-3.5 py-2.5 font-serif text-[16px] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="checkout-email"
                  className="block font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]"
                >
                  Email *
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="meera@example.com"
                  className="mt-1.5 w-full rounded-none border border-[var(--color-border)] bg-transparent px-3.5 py-2.5 font-serif text-[16px] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]"
                >
                  Phone *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98450 56789"
                  className="mt-1.5 w-full rounded-none border border-[var(--color-border)] bg-transparent px-3.5 py-2.5 font-serif text-[16px] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="checkout-address"
                className="block font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]"
              >
                Street address *
              </label>
              <input
                id="checkout-address"
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="22, Temple Avenue, Mylapore"
                className="mt-1.5 w-full rounded-none border border-[var(--color-border)] bg-transparent px-3.5 py-2.5 font-serif text-[16px] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="checkout-city"
                  className="block font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]"
                >
                  City *
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Chennai"
                  className="mt-1.5 w-full rounded-none border border-[var(--color-border)] bg-transparent px-3.5 py-2.5 font-serif text-[16px] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="checkout-state"
                  className="block font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]"
                >
                  State *
                </label>
                <input
                  id="checkout-state"
                  type="text"
                  required
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  placeholder="Tamil Nadu"
                  className="mt-1.5 w-full rounded-none border border-[var(--color-border)] bg-transparent px-3.5 py-2.5 font-serif text-[16px] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="checkout-pin"
                  className="block font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]"
                >
                  PIN code *
                </label>
                <input
                  id="checkout-pin"
                  type="text"
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="600004"
                  className="mt-1.5 w-full rounded-none border border-[var(--color-border)] bg-transparent px-3.5 py-2.5 font-serif text-[16px] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="border border-[var(--color-border)]/75 p-6 sm:p-8">
          <h2 className="font-serif font-normal text-[24px] text-[var(--color-primary)]">
            Payment preference (Preview)
          </h2>
          <p className="mt-1 font-serif text-[14.5px] text-[var(--color-text-muted)]">
            This boutique preview demonstrates the checkout experience without
            processing live payments.
          </p>

          <div
            role="radiogroup"
            aria-label="Payment method"
            className="mt-4 space-y-2.5"
          >
            {PAYMENT_METHODS.map((method) => {
              const checked = paymentId === method.id;
              return (
                <label
                  key={method.id}
                  className={`flex items-start gap-3 border p-3.5 cursor-pointer transition-colors ${
                    checked
                      ? "border-[var(--color-primary)] bg-[var(--color-hero)]/45"
                      : "border-[var(--color-border)] hover:border-[var(--color-primary)]"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.id}
                    checked={checked}
                    onChange={() => setPaymentId(method.id)}
                    className="mt-1 accent-[var(--color-primary)]"
                  />
                  <div>
                    <span className="block font-sans text-[11px] uppercase tracking-[0.14em] text-[var(--color-primary)]">
                      {method.label}
                    </span>
                    <span className="block font-serif text-[14.5px] text-[var(--color-text-muted)]">
                      {method.detail}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      <aside className="lg:col-span-5 border border-[var(--color-border)] bg-[var(--color-hero)]/40 p-6 sm:p-7">
        <h2 className="font-serif font-normal text-[24px] text-[var(--color-primary)]">
          Your drapes
        </h2>

        <ul className="mt-4 divide-y divide-[var(--color-border)]/70">
          {items.map((item) => {
            const product = getProductById(item.productId);
            if (!product) return null;
            return (
              <li
                key={item.productId}
                className="py-3.5 flex items-center gap-3.5"
              >
                <div className="relative w-14 aspect-[3/4] shrink-0 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-[17px] text-[var(--color-primary)] truncate">
                    {product.title}
                  </p>
                  <p className="font-sans text-[10.5px] text-[var(--color-text-muted)]">
                    Qty {item.quantity} · {item.blouseStitching}
                  </p>
                </div>
                <p className="font-serif text-[16px] text-[var(--color-text)] tabular-nums">
                  {formatInr(product.priceInr * item.quantity)}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 pt-4 border-t border-[var(--color-border)]/70 space-y-2">
          <div className="flex justify-between font-serif text-[15.5px]">
            <span className="text-[var(--color-text-muted)]">Shipping</span>
            <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-[var(--color-primary)]">
              Complimentary
            </span>
          </div>
          <div className="flex justify-between items-baseline pt-2">
            <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[var(--color-text)]">
              Total
            </span>
            <span className="font-serif text-[23px] text-[var(--color-primary)] tabular-nums">
              {formatInr(subtotalInr)}
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 w-full rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-white)] font-sans text-[11px] uppercase tracking-[0.2em] px-6 py-3.5 transition-colors cursor-pointer"
        >
          Place preview order
        </button>

        <Link
          href="/cart"
          className="mt-3 block text-center font-sans text-[10.5px] uppercase tracking-[0.16em] text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
        >
          &larr; Return to shopping bag
        </Link>
      </aside>
    </form>
    </>
  );
}
