import Hero from "@/components/Hero";
import TriageDemoWidget from "@/components/TriageDemoWidget";
import PricingTiers from "@/components/PricingTiers";

export default function Home() {
  return (
    <>
      {/* Hero — always first */}
      <Hero />

      {/* Triage demo section */}
      <section
        id="triage-demo"
        className="max-w-3xl mx-auto w-full px-6 py-24"
        aria-label="Live triage demo"
      >
        {/* Section heading */}
        <div className="mb-10 text-center">
          <p
            className="text-xs font-[family-name:var(--font-heading)] tracking-widest uppercase mb-3"
            style={{ color: "#FF6B35" }}
          >
            Live Triage Demo
          </p>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] leading-tight"
            style={{ color: "#F0F4F8" }}
          >
            See it in action.
          </h2>
          <p
            className="mt-3 text-sm sm:text-base max-w-xl mx-auto leading-relaxed"
            style={{
              color: "rgba(240,244,248,0.55)",
              fontFamily: "var(--font-body)",
            }}
          >
            A real ammonia spike. A real triage. Sub-minute response — not
            48-hour forum limbo.
          </p>
        </div>

        <TriageDemoWidget />
      </section>

      {/* Pricing section */}
      <section
        id="pricing"
        className="max-w-6xl mx-auto w-full px-6 py-24"
        aria-label="Pricing"
      >
        <PricingTiers />
      </section>
    </>
  );
}
