import { NextRequest, NextResponse } from "next/server";
import { getPayPalAccessToken, PAYPAL_BASE_URL, PACKS, PackKey } from "@/lib/paypal";

export async function POST(req: NextRequest) {
  const body = await req.json() as { pack?: PackKey };
  const pack = body.pack;

  if (!pack || !PACKS[pack]) {
    return NextResponse.json({ error: "Invalid or missing pack" }, { status: 400 });
  }

  const selected = PACKS[pack];

  try {
    const accessToken = await getPayPalAccessToken();

    const res = await fetch(`${PAYPAL_BASE_URL}/v2/checkout/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [
          {
            reference_id: pack,
            description: `${selected.name} — ${selected.sessions} × 60-min Zoom yoga session${selected.sessions > 1 ? "s" : ""}`,
            amount: {
              currency_code: "AUD",
              value: selected.price.toFixed(2),
            },
          },
        ],
        application_context: {
          brand_name: "My Yoga Class",
          locale: "en-AU",
          user_action: "PAY_NOW",
        },
      }),
    });

    const order = await res.json();
    if (!res.ok) {
      console.error("[paypal/create-order]", order);
      return NextResponse.json({ error: order.message ?? "Order creation failed" }, { status: 500 });
    }

    return NextResponse.json({ id: order.id });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    console.error("[paypal/create-order]", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
