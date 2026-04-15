import { NextRequest, NextResponse } from "next/server";

// Node runtime: the stripe SDK uses Node APIs.
export const runtime = "nodejs";

type Cadence = "one_time" | "monthly" | "yearly";
type CheckoutBody = { tier: string; priceCents: number; cadence: Cadence };

export async function POST(req: NextRequest): Promise<NextResponse> {
  let body: CheckoutBody;
  try {
    body = (await req.json()) as CheckoutBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_body" },
      { status: 400 }
    );
  }

  const { tier, priceCents, cadence } = body;
  const validCadence: Cadence[] = ["one_time", "monthly", "yearly"];
  if (
    !tier ||
    typeof priceCents !== "number" ||
    priceCents <= 0 ||
    !validCadence.includes(cadence)
  ) {
    return NextResponse.json(
      { ok: false, error: "invalid_body" },
      { status: 400 }
    );
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;
  const useStripe = typeof secretKey === "string" && secretKey.startsWith("sk_");

  // --- Mock path (default). No Stripe import, no network call. ---
  if (!useStripe) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return NextResponse.json({
      ok: true,
      order_id: crypto.randomUUID(),
      mode: cadence === "one_time" ? "payment" : "subscription",
    });
  }

  // --- Real path. Dynamic import so the mock path stays Stripe-free. ---
  try {
    const StripeMod = await import("stripe");
    const Stripe = StripeMod.default;
    const stripe = new Stripe(secretKey!);

    const origin = req.nextUrl.origin;
    const isSubscription = cadence !== "one_time";

    // Build price_data typed as Stripe.Checkout.SessionCreateParams.LineItem.PriceData
    type PriceData =
      import("stripe").Stripe.Checkout.SessionCreateParams.LineItem.PriceData;

    const priceData: PriceData = isSubscription
      ? {
          currency: "usd",
          product_data: { name: tier },
          unit_amount: priceCents,
          recurring: { interval: cadence === "yearly" ? "year" : "month" },
        }
      : {
          currency: "usd",
          product_data: { name: tier },
          unit_amount: priceCents,
        };

    const session = await stripe.checkout.sessions.create({
      mode: isSubscription ? "subscription" : "payment",
      payment_method_types: ["card"],
      line_items: [{ price_data: priceData, quantity: 1 }],
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    // Missing `stripe` package, bad key, or network error — fall back to mock.
    console.warn("[checkout] stripe path failed, falling back to mock:", err);
    await new Promise((resolve) => setTimeout(resolve, 400));
    return NextResponse.json({
      ok: true,
      order_id: crypto.randomUUID(),
      fallback: true,
      mode: cadence === "one_time" ? "payment" : "subscription",
    });
  }
}
