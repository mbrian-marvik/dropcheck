"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type Cadence = "one_time" | "monthly" | "yearly";

// Tier display labels aligned with Lean Canvas names
const TIER_LABELS: Record<string, string> = {
  preventative: "Preventative Care",
  "icu-pro": "ICU Pro",
  "code-blue": "Code Blue Consult",
};

function CheckoutForm() {
  const router = useRouter();
  const params = useSearchParams();
  const tierId = params.get("tier") ?? "icu-pro";
  const tierName = TIER_LABELS[tierId] ?? tierId;
  const priceCents = Number(params.get("priceCents") ?? 1500);
  const rawCadence = params.get("cadence") ?? "monthly";
  const cadence: Cadence =
    rawCadence === "monthly" || rawCadence === "yearly"
      ? rawCadence
      : "one_time";
  const cadenceLabel =
    cadence === "monthly"
      ? "/ month"
      : cadence === "yearly"
      ? "/ year"
      : "one-time";

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ tier: tierName, priceCents, cadence }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url as string;
        return;
      }
      if (data.ok && data.order_id) {
        router.push(`/checkout/success?order_id=${data.order_id}`);
        return;
      }
      setError(data.error ?? "Something went wrong.");
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main
      className="mx-auto max-w-md px-6 py-16 w-full"
      style={{ color: "#F0F4F8" }}
    >
      {/* Demo notice */}
      <div
        className="mb-6 rounded px-4 py-3 text-sm"
        style={{
          backgroundColor: "rgba(238,66,102,0.1)",
          border: "1px solid rgba(238,66,102,0.3)",
          color: "#EE4266",
        }}
      >
        Demo checkout — no real payment will be taken. Test card:
        <code className="ml-1 font-[family-name:var(--font-heading)]">
          4242 4242 4242 4242
        </code>
      </div>

      <h1
        className="mb-1 text-2xl font-bold font-[family-name:var(--font-heading)]"
        style={{ color: "#F0F4F8" }}
      >
        Checkout
      </h1>
      <p
        className="mb-1 text-lg font-[family-name:var(--font-heading)]"
        style={{ color: "#FF6B35" }}
      >
        {tierName}
      </p>
      <p
        className="mb-8 text-sm font-[family-name:var(--font-heading)]"
        style={{ color: "rgba(240,244,248,0.45)" }}
      >
        ${(priceCents / 100).toFixed(2)} {cadenceLabel}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Cardholder name" name="name" placeholder="Alex Example" required />
        <Field
          label="Card number"
          name="card"
          placeholder="4242 4242 4242 4242"
          inputMode="numeric"
          required
        />
        <div className="grid grid-cols-2 gap-4">
          <Field label="Expiry" name="expiry" placeholder="12 / 29" required />
          <Field
            label="CVC"
            name="cvc"
            placeholder="123"
            inputMode="numeric"
            required
          />
        </div>
        {error && (
          <p className="text-sm" style={{ color: "#EE4266" }}>
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded py-3 font-bold text-sm font-[family-name:var(--font-heading)] tracking-wide transition-all duration-150 hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
          style={{ backgroundColor: "#FF6B35", color: "#fff" }}
        >
          {submitting
            ? "Processing..."
            : `Pay $${(priceCents / 100).toFixed(2)}`}
        </button>
      </form>
    </main>
  );
}

function Field(
  props: React.InputHTMLAttributes<HTMLInputElement> & { label: string }
) {
  const { label, ...rest } = props;
  return (
    <label className="block">
      <span
        className="mb-1 block text-xs font-[family-name:var(--font-heading)] tracking-widest uppercase"
        style={{ color: "rgba(240,244,248,0.45)" }}
      >
        {label}
      </span>
      <input
        {...rest}
        className="w-full rounded px-3 py-2.5 text-sm outline-none transition-colors"
        style={{
          backgroundColor: "rgba(240,244,248,0.05)",
          border: "1px solid rgba(240,244,248,0.15)",
          color: "#F0F4F8",
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = "rgba(255,107,53,0.6)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = "rgba(240,244,248,0.15)";
        }}
      />
    </label>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense>
      <CheckoutForm />
    </Suspense>
  );
}
