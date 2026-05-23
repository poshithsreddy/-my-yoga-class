import { NextRequest, NextResponse } from "next/server";
import { stripe, PLANS, PlanKey } from "@/lib/stripe";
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

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    currency: "aud",
    customer_email: user.email,
    line_items: [{ price: PLANS[plan].priceId, quantity: 1 }],
    metadata: { userId: user.id, plan },
    success_url: `${appUrl}/dashboard/student?checkout=success`,
    cancel_url: `${appUrl}/pricing`,
    subscription_data: {
      metadata: { userId: user.id, plan },
    },
  });

  return NextResponse.json({ url: session.url });
}
