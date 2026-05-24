import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@/lib/supabase/server";

// Admin client — bypasses RLS, used only after signature is verified
function createAdminClient() {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => [], setAll: () => {} } }
  );
}

export async function POST(req: NextRequest) {
  // ── Auth — get userId from session, NOT from request body ──────────────────
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // ── Parse & validate body ──────────────────────────────────────────────────
  const body = await req.json() as {
    razorpay_order_id?:   string;
    razorpay_payment_id?: string;
    razorpay_signature?:  string;
    plan?:                string;
  };

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, plan } = body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !plan) {
    return NextResponse.json(
      { error: "Missing required fields: razorpay_order_id, razorpay_payment_id, razorpay_signature, plan" },
      { status: 400 }
    );
  }

  // ── Verify HMAC-SHA256 signature ───────────────────────────────────────────
  // Algorithm: HMAC-SHA256( order_id + "|" + payment_id, KEY_SECRET )
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    console.warn("[verify-payment] Signature mismatch for order", razorpay_order_id);
    return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
  }

  // ── Signature valid — save subscription ────────────────────────────────────
  const adminSupabase = createAdminClient();
  const now       = new Date();
  const nextMonth = new Date(now);
  nextMonth.setMonth(nextMonth.getMonth() + 1);

  const { error } = await adminSupabase.from("subscriptions").upsert({
    student_id:              user.id,                 // from server-side auth ✓
    plan,
    status:                  "active",
    stripe_subscription_id:  razorpay_payment_id,     // field repurposed for Razorpay ID
    current_period_start:    now.toISOString(),
    current_period_end:      nextMonth.toISOString(),
  });

  if (error) {
    console.error("[verify-payment] Supabase upsert error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
