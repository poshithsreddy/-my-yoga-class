// ─────────────────────────────────────────────────────────────────────────────
// Razorpay integration for My Yoga Class
// Indian business collecting AUD payments from Australian customers
//
// Setup:
//   1. Sign up at https://razorpay.com → activate International Payments
//   2. Go to Settings → API Keys → generate Key ID & Key Secret
//   3. Add to .env.local (see .env.local.example)
// ─────────────────────────────────────────────────────────────────────────────

import Razorpay from "razorpay";

export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

// AUD amounts in paise-equivalent (smallest unit).
// Razorpay processes international payments in the card's currency.
// Settlement arrives in INR to your Indian bank account.
export const PLANS = {
  group_monthly: {
    name: "Group Classes",
    amountAUD: 4900,      // $49.00 AUD in cents
    interval: "monthly",
    sessions: null,
    description: "Unlimited live group yoga classes",
  },
  one_on_one_starter: {
    name: "1-on-1 Starter",
    amountAUD: 9900,      // $99.00 AUD in cents
    interval: "monthly",
    sessions: 4,
    description: "4 private 1-on-1 yoga sessions per month",
  },
  one_on_one_regular: {
    name: "1-on-1 Regular",
    amountAUD: 17900,     // $179.00 AUD in cents
    interval: "monthly",
    sessions: 8,
    description: "8 private 1-on-1 yoga sessions per month",
  },
} as const;

export type PlanKey = keyof typeof PLANS;

// Teacher payout — handled via simple INR bank transfer, NOT Razorpay
// Platform take rate: 25% (you keep) / 75% (teacher keeps)
export const PLATFORM_FEE_PERCENT = 25;
