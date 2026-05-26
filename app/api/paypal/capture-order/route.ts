import { NextRequest, NextResponse } from "next/server";
import { getPayPalAccessToken, PAYPAL_BASE_URL, PACKS, PackKey } from "@/lib/paypal";
import { createClient } from "@/lib/supabase/server";
import { createServerClient } from "@supabase/ssr";

function createAdminClient() {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  );
}

export async function POST(req: NextRequest) {
  const body = await req.json() as { orderID?: string; pack?: PackKey };
  const { orderID, pack } = body;

  if (!orderID || !pack || !PACKS[pack]) {
    return NextResponse.json({ error: "Missing orderID or pack" }, { status: 400 });
  }

  // Get authenticated user
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Capture the PayPal order
    const accessToken = await getPayPalAccessToken();
    const res = await fetch(`${PAYPAL_BASE_URL}/v2/checkout/orders/${orderID}/capture`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const capture = await res.json();
    if (!res.ok || capture.status !== "COMPLETED") {
      console.error("[paypal/capture-order]", capture);
      return NextResponse.json({ error: "Payment capture failed" }, { status: 500 });
    }

    // Save the purchase to Supabase
    const selected = PACKS[pack];
    const now = new Date();
    const expiresAt = selected.validWeeks
      ? new Date(now.getTime() + selected.validWeeks * 7 * 24 * 60 * 60 * 1000)
      : null;

    const admin = createAdminClient();
    const { error } = await admin.from("subscriptions").insert({
      student_id:             user.id,
      plan:                   pack,
      status:                 "active",
      stripe_subscription_id: capture.id,     // repurposed field for PayPal capture ID
      current_period_start:   now.toISOString(),
      current_period_end:     expiresAt?.toISOString() ?? null,
      sessions_remaining:     selected.sessions,
    });

    if (error) {
      console.error("[paypal/capture-order] Supabase:", error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, sessions: selected.sessions });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    console.error("[paypal/capture-order]", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
