// Creates a Razorpay order for subscription checkout
// Called from the frontend when user clicks a pricing plan button

import { NextRequest, NextResponse } from "next/server";
import { razorpay, PLANS, PlanKey } from "@/lib/razorpay";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { plan } = await req.json() as { plan: PlanKey };

  if (!PLANS[plan]) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const selectedPlan = PLANS[plan];

  // Create a Razorpay order
  // For subscriptions, Razorpay uses "subscription" object.
  // For simplest MVP: create a one-time order per month (simpler to implement)
  // then auto-renew via Razorpay Subscriptions (requires plan IDs set up in dashboard)
  const order = await razorpay.orders.create({
    amount: selectedPlan.amountAUD,  // in smallest currency unit (cents for AUD)
    currency: "AUD",
    receipt: `order_${user.id}_${Date.now()}`,
    notes: {
      userId: user.id,
      plan,
      email: user.email ?? "",
    },
  });

  return NextResponse.json({
    orderId: order.id,
    amount: selectedPlan.amountAUD,
    currency: "AUD",
    keyId: process.env.RAZORPAY_KEY_ID,
    planName: selectedPlan.name,
  });
}
