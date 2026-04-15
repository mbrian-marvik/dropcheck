import Link from "next/link";

// ---------------------------------------------------------------------------
// Data — exact names, prices, and features from the Lean Canvas
// ---------------------------------------------------------------------------

const TIERS = [
  {
    id: "preventative",
    name: "Preventative Care",
    price: 49,
    priceCents: 4900,
    cadence: "yearly" as const,
    cadenceLabel: "/yr",
    billing: "Billed annually",
    badge: null,
    badgeStyle: "emergency" as const | null,
    featured: false,
    features: [
      "Basic wiki and standard channel access",
      "#water-chemistry channel",
      "#tank-setup channel",
      "Community support",
    ],
    cta: "Start Monitoring",
    ctaStyle: "outline" as const,
    borderStyle: "default" as const,
  },
  {
    id: "icu-pro",
    name: "ICU Pro",
    price: 15,
    priceCents: 1500,
    cadence: "monthly" as const,
    cadenceLabel: "/mo",
    billing: "Billed monthly",
    badge: "MOST POPULAR",
    badgeStyle: null as "emergency" | null,
    featured: true,
    features: [
      "Priority pings",
      "Media uploads (photo/video diagnostics)",
      "Bot integrations",
      "All Preventative Care features included",
    ],
    cta: "Activate ICU Pro",
    ctaStyle: "primary" as const,
    borderStyle: "featured" as const,
  },
  {
    id: "code-blue",
    name: "Code Blue Consult",
    price: 35,
    priceCents: 3500,
    cadence: "one-time" as const,
    cadenceLabel: "one-time",
    billing: "Single session",
    badge: "EMERGENCY",
    badgeStyle: "emergency" as const,
    featured: false,
    features: [
      "Immediate 1-on-1 vetted aquarist escalation",
      "Direct expert access",
      "Emergency response",
    ],
    cta: "Request Consult",
    ctaStyle: "accent" as const,
    borderStyle: "accent" as const,
  },
] as const;

// ---------------------------------------------------------------------------
// CheckIcon — minimal inline SVG
// ---------------------------------------------------------------------------

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className="shrink-0 mt-0.5"
    >
      <circle cx="7" cy="7" r="6.25" stroke="#FF6B35" strokeWidth="1.25" />
      <path
        d="M4.5 7L6.5 9L9.5 5"
        stroke="#FF6B35"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Accent check icon for Code Blue card
function AccentCheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className="shrink-0 mt-0.5"
    >
      <circle cx="7" cy="7" r="6.25" stroke="#EE4266" strokeWidth="1.25" />
      <path
        d="M4.5 7L6.5 9L9.5 5"
        stroke="#EE4266"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// PricingCard
// ---------------------------------------------------------------------------

type Tier = (typeof TIERS)[number];

function PricingCard({ tier }: { tier: Tier }) {
  const checkoutHref = `/checkout?tier=${tier.id}&priceCents=${tier.priceCents}&cadence=${
    tier.cadence === "one-time" ? "one_time" : tier.cadence
  }`;

  // --- border & glow style ---
  const containerBase =
    "relative flex flex-col rounded-xl p-7 transition-transform duration-200 hover:-translate-y-1";

  let containerStyle: React.CSSProperties;
  if (tier.borderStyle === "featured") {
    containerStyle = {
      backgroundColor: "#0F1D33",
      border: "2px solid #FF6B35",
      boxShadow: "0 0 32px rgba(255,107,53,0.18), 0 4px 24px rgba(0,0,0,0.5)",
    };
  } else if (tier.borderStyle === "accent") {
    containerStyle = {
      backgroundColor: "#0F1D33",
      border: "1px solid rgba(238,66,102,0.45)",
      boxShadow: "0 0 20px rgba(238,66,102,0.08), 0 4px 24px rgba(0,0,0,0.4)",
    };
  } else {
    containerStyle = {
      backgroundColor: "#0F1D33",
      border: "1px solid rgba(240,244,248,0.1)",
      boxShadow: "0 4px 24px rgba(0,0,0,0.35)",
    };
  }

  // --- badge ---
  let badge: React.ReactNode = null;
  if (tier.badge) {
    const isEmergency = tier.badgeStyle === "emergency";
    badge = (
      <span
        className="inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold tracking-widest font-[family-name:var(--font-heading)] uppercase"
        style={
          isEmergency
            ? {
                backgroundColor: "rgba(238,66,102,0.15)",
                color: "#EE4266",
                border: "1px solid rgba(238,66,102,0.4)",
              }
            : {
                backgroundColor: "rgba(255,107,53,0.12)",
                color: "#FF6B35",
                border: "1px solid rgba(255,107,53,0.35)",
              }
        }
      >
        {tier.badge}
      </span>
    );
  }

  // --- CTA button ---
  let ctaStyle: React.CSSProperties;
  let ctaClass: string;
  if (tier.ctaStyle === "primary") {
    ctaStyle = { backgroundColor: "#FF6B35", color: "#fff" };
    ctaClass =
      "w-full py-3 rounded font-bold text-sm font-[family-name:var(--font-heading)] tracking-wide transition-all duration-150 hover:opacity-90 active:scale-[0.98] text-center block";
  } else if (tier.ctaStyle === "accent") {
    ctaStyle = { backgroundColor: "#EE4266", color: "#fff" };
    ctaClass =
      "w-full py-3 rounded font-bold text-sm font-[family-name:var(--font-heading)] tracking-wide transition-all duration-150 hover:opacity-90 active:scale-[0.98] text-center block";
  } else {
    ctaStyle = {
      border: "1px solid rgba(240,244,248,0.25)",
      color: "#F0F4F8",
      backgroundColor: "transparent",
    };
    ctaClass =
      "w-full py-3 rounded font-bold text-sm font-[family-name:var(--font-heading)] tracking-wide transition-all duration-150 hover:bg-white/5 active:scale-[0.98] text-center block";
  }

  const useAccentCheck = tier.borderStyle === "accent";

  return (
    <div
      className={containerBase + (tier.featured ? " scale-[1.025] z-10" : "")}
      style={containerStyle}
    >
      {/* Badge row */}
      <div className="flex items-center justify-between mb-4 min-h-[22px]">
        {badge ?? <span />}
        {/* Featured "recommended" indicator */}
        {tier.featured && (
          <span
            className="text-[9px] font-[family-name:var(--font-heading)] tracking-widest uppercase"
            style={{ color: "rgba(255,107,53,0.6)" }}
          >
            RECOMMENDED
          </span>
        )}
      </div>

      {/* Tier name */}
      <h3
        className="text-lg font-bold font-[family-name:var(--font-heading)] mb-1 leading-tight"
        style={{ color: "#F0F4F8" }}
      >
        {tier.name}
      </h3>

      {/* Price block */}
      <div className="flex items-end gap-1 mb-1">
        <span
          className="text-4xl font-bold font-[family-name:var(--font-heading)] leading-none"
          style={{
            color: tier.featured
              ? "#FF6B35"
              : tier.borderStyle === "accent"
              ? "#EE4266"
              : "#F0F4F8",
          }}
        >
          ${tier.price}
        </span>
        <span
          className="text-sm mb-1 font-[family-name:var(--font-heading)]"
          style={{ color: "rgba(240,244,248,0.45)" }}
        >
          {tier.cadenceLabel}
        </span>
      </div>
      <p
        className="text-xs mb-6 font-[family-name:var(--font-heading)]"
        style={{ color: "rgba(240,244,248,0.3)" }}
      >
        {tier.billing}
      </p>

      {/* Feature list */}
      <ul className="space-y-2.5 mb-8 flex-1">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            {useAccentCheck ? <AccentCheckIcon /> : <CheckIcon />}
            <span
              className="text-sm leading-snug"
              style={{
                color: "rgba(240,244,248,0.7)",
                fontFamily: "var(--font-body)",
              }}
            >
              {f}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Link href={checkoutHref} className={ctaClass} style={ctaStyle}>
        {tier.cta}
      </Link>
    </div>
  );
}

// ---------------------------------------------------------------------------
// PricingTiers — section export
// ---------------------------------------------------------------------------

export default function PricingTiers() {
  return (
    <div className="w-full">
      {/* Section header */}
      <div className="text-center mb-14">
        <p
          className="text-xs font-[family-name:var(--font-heading)] tracking-widest uppercase mb-3"
          style={{ color: "#FF6B35" }}
        >
          Protocols &amp; Pricing
        </p>
        <h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] leading-tight"
          style={{ color: "#F0F4F8" }}
        >
          Choose Your Protocol
        </h2>
        <p
          className="mt-3 text-sm sm:text-base max-w-md mx-auto leading-relaxed"
          style={{
            color: "rgba(240,244,248,0.5)",
            fontFamily: "var(--font-body)",
          }}
        >
          From baseline monitoring to emergency escalation.
        </p>
      </div>

      {/* Three-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-4 items-stretch">
        {TIERS.map((tier) => (
          <PricingCard key={tier.id} tier={tier} />
        ))}
      </div>

      {/* Footer note */}
      <p
        className="text-center text-xs mt-10 font-[family-name:var(--font-heading)]"
        style={{ color: "rgba(240,244,248,0.2)" }}
      >
        Demo mode — no real payment taken until Stripe keys are configured.
      </p>
    </div>
  );
}
