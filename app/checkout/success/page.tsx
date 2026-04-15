import Link from "next/link";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order_id?: string; session_id?: string }>;
}) {
  const params = await searchParams;
  const ref = params.session_id ?? params.order_id ?? "n/a";
  const isReal = Boolean(params.session_id);

  return (
    <main
      className="mx-auto max-w-md px-6 py-24 text-center w-full"
      style={{ color: "#F0F4F8" }}
    >
      {/* Pulse indicator — alive! */}
      <div className="flex justify-center mb-6">
        <span className="relative flex h-5 w-5">
          <span
            className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
            style={{ backgroundColor: "#FF6B35" }}
          />
          <span
            className="relative inline-flex rounded-full h-5 w-5"
            style={{ backgroundColor: "#FF6B35" }}
          />
        </span>
      </div>

      <h1
        className="mb-3 text-2xl font-bold font-[family-name:var(--font-heading)]"
        style={{ color: "#F0F4F8" }}
      >
        {isReal ? "Welcome aboard." : "Demo order confirmed."}
      </h1>

      <p
        className="mb-4 text-sm leading-relaxed"
        style={{
          color: "rgba(240,244,248,0.6)",
          fontFamily: "var(--font-body)",
        }}
      >
        {isReal
          ? "Your Stripe test session completed. No real money moved. Test subscriptions cancel automatically — nothing to clean up."
          : "This is a demo — your tank is still in safe hands. No real payment was taken. Wire up Stripe keys to activate real billing."}
      </p>

      <p
        className="mb-8 text-xs font-[family-name:var(--font-heading)]"
        style={{ color: "rgba(240,244,248,0.25)" }}
      >
        Reference: <code>{ref}</code>
      </p>

      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded px-5 py-2.5 text-sm font-bold font-[family-name:var(--font-heading)] transition-all duration-150 hover:bg-white/5 active:scale-[0.98]"
        style={{
          border: "1px solid rgba(240,244,248,0.2)",
          color: "#F0F4F8",
        }}
      >
        Back to home
      </Link>
    </main>
  );
}
