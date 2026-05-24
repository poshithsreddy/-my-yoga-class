import { NextRequest, NextResponse } from "next/server";
import { razorpay, PLANS, PlanKey } from "@/lib/razorpay";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  // ── Auth ────────────────────────────────────────────────────────────────────
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // ── Validate plan ───────────────────────────────────────────────────────────
  const body = await req.json() as { plan?: PlanKey };
  const plan = body.plan;

  if (!plan || !PLANS[plan]) {
    return NextResponse.json({ error: "Invalid or missing plan" }, { status: 400 });
  }

  const selectedPlan = PLANS[plan];

  // Validate minimum amount (100 = smallest Razorpay unit)
  if (selectedPlan.amountAUD < 100) {
    return NextResponse.json({ error: "Amount below minimum (100)" }, { status: 400 });
  }

  // ── Create Razorpay order ──────────────────────────────────────────────────
  // Receipt must be ≤ 40 chars — use short timestamp only
  const receipt = `rcpt_${Date.now()}`;   // e.g. rcpt_1716900123456 → 19 chars ✓

  try {
    const order = await razorpay.orders.create({
      amount: selectedPlan.amountAUD,
      currency: "AUD",
      receipt,
      notes: {
        userId: user.id,
        plan:   String(plan),
        email:  user.email ?? "",
      },
    });

    return NextResponse.json({
      orderId:  order.id,
      amount:   selectedPlan.amountAUD,
      currency: "AUD",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Razorpay order creation failed";
    console.error("[create-order]", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
