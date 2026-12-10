interface CheckoutStepsProps {
  currentStep: 1 | 2 | 3;
}

const STEPS = [
  { step: 1, label: "01 · Shopping Bag" },
  { step: 2, label: "02 · Delivery & Payment" },
  { step: 3, label: "03 · Confirmation" },
] as const;

export function CheckoutSteps({ currentStep }: CheckoutStepsProps) {
  return (
    <ol
      aria-label="Checkout progress"
      className="mb-8 flex flex-wrap items-center justify-center gap-4 sm:gap-8 border-b border-[var(--color-border)]/55 pb-4"
    >
      {STEPS.map((item) => {
        const active = item.step === currentStep;
        const completed = item.step < currentStep;
        return (
          <li
            key={item.step}
            className={`font-sans text-[10.5px] uppercase tracking-[0.18em] ${
              active
                ? "text-[var(--color-primary)] font-medium underline underline-offset-8"
                : completed
                  ? "text-[var(--color-text)]"
                  : "text-[var(--color-text-muted)]"
            }`}
          >
            {item.label}
          </li>
        );
      })}
    </ol>
  );
}
