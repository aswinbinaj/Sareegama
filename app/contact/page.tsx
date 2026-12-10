import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Atelier",
  description:
    "Reach Sareegamaa for saree inquiries, private draping consultations, and handloom curation.",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="w-full bg-[var(--color-hero)] py-12 sm:py-16 px-5 text-center border-b border-[var(--color-border)]/50">
        <div className="max-w-[640px] mx-auto">
          <p className="font-sans text-[10.5px] uppercase tracking-[0.24em] text-[var(--color-accent)]">
            CONCIERGE &amp; APPOINTMENTS
          </p>
          <h1 className="mt-3 font-serif font-normal text-[36px] sm:text-[48px] leading-[1.12] text-[var(--color-primary)]">
            Connect with <span className="italic">Sareegamaa</span>
          </h1>
          <p className="mt-3.5 font-serif text-[16px] sm:text-[18px] leading-[1.6] text-[var(--color-text)]">
            Reach our textile concierge for saree availability, weave details,
            video drape previews, and bridal trousseau curation.
          </p>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-[15px] md:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="md:col-span-5 space-y-4">
            <div className="rounded-sm border border-[var(--color-border)]/65 bg-[var(--color-hero)]/25 p-5">
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-accent)]">
                WHATSAPP &amp; ORDERS
              </p>
              <p className="mt-2 font-serif text-[22px] text-[var(--color-primary)]">
                +91 99959 96455
              </p>
              <p className="mt-1 font-serif text-[15px] text-[var(--color-text-muted)]">
                Direct WhatsApp assistance for current drape availability and
                dispatch updates.
              </p>
            </div>

            <div className="rounded-sm border border-[var(--color-border)]/65 bg-[var(--color-white)]/45 p-5">
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-accent)]">
                INSTAGRAM &amp; EMAIL
              </p>
              <dl className="mt-3 space-y-2.5 font-serif text-[16px] text-[var(--color-text)]">
                <div>
                  <dt className="font-sans text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                    Instagram
                  </dt>
                  <dd>
                    <a
                      href="https://www.instagram.com/saree.gamaa/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--color-primary)] hover:underline underline-offset-4"
                    >
                      @saree.gamaa
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-sans text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                    Email
                  </dt>
                  <dd>concierge@sareegamaa.in</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-sm border border-[var(--color-border)]/65 bg-[var(--color-white)]/45 p-5">
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-accent)]">
                ATELIER POLICIES
              </p>
              <ul className="mt-2.5 space-y-1.5 font-serif text-[15px] text-[var(--color-text)]">
                <li>Tuesday – Sunday · 11:00 AM to 7:00 PM IST</li>
                <li>No returns, exchanges, or Cash on Delivery</li>
                <li>Parcel unboxing video mandatory for claims</li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-7 rounded-sm border border-[var(--color-border)]/75 bg-[var(--color-white)]/55 p-6 sm:p-9">
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-accent)]">
              DIRECT MESSAGE
            </p>
            <h2 className="mt-1.5 font-serif font-normal text-[28px] text-[var(--color-primary)]">
              Write to our concierge
            </h2>
            <p className="mt-1.5 mb-6 font-serif text-[15.5px] text-[var(--color-text-muted)]">
              Share your occasion, preferred saree colourways, or inquiry below.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
