"use client";

import { useState } from "react";

const INQUIRY_TOPICS = [
  "Bridal & Trousseau Consultation",
  "Private Atelier Viewing",
  "Weave & Customisation Inquiry",
  "Order & Delivery Assistance",
] as const;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-[var(--color-border)] bg-[var(--color-hero)]/45 p-7 sm:p-9 text-center">
        <p className="font-sans text-[10.5px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
          INQUIRY RECEIVED
        </p>
        <h2 className="mt-2.5 font-serif font-normal text-[28px] text-[var(--color-primary)]">
          Thank you, {name}.
        </h2>
        <p className="mt-3 font-serif text-[16px] leading-[1.6] text-[var(--color-text)] max-w-[440px] mx-auto">
          Our textile concierge has logged your note regarding{" "}
          <span className="italic">{topic}</span>. In a live deployment, a
          stylist would write back to <span className="underline">{email}</span>{" "}
          within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="mt-6 rounded-none border border-[var(--color-border)] hover:border-[var(--color-primary)] px-6 py-2.5 font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-primary)] cursor-pointer transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="contact-name"
          className="block font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]"
        >
          Full name *
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ananya Rao"
          className="mt-2 w-full rounded-none border border-[var(--color-border)] bg-transparent px-3.5 py-2.5 font-serif text-[16px] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 focus:border-[var(--color-primary)] focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-email"
            className="block font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]"
          >
            Email address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ananya@example.com"
            className="mt-2 w-full rounded-none border border-[var(--color-border)] bg-transparent px-3.5 py-2.5 font-serif text-[16px] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 focus:border-[var(--color-primary)] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]"
          >
            Telephone (optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98450 12345"
            className="mt-2 w-full rounded-none border border-[var(--color-border)] bg-transparent px-3.5 py-2.5 font-serif text-[16px] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 focus:border-[var(--color-primary)] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]"
        >
          Subject
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-2 w-full rounded-none border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 py-2.5 font-serif text-[16px] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
        >
          {INQUIRY_TOPICS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-sans text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about the occasion, saree colourways you are drawn to, or preferred viewing dates."
          className="mt-2 w-full rounded-none border border-[var(--color-border)] bg-transparent px-3.5 py-2.5 font-serif text-[16px] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 focus:border-[var(--color-primary)] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-white)] font-sans text-[11px] uppercase tracking-[0.2em] px-8 py-3.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
      >
        Send inquiry
      </button>
    </form>
  );
}
