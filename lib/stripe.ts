import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
  typescript: true,
});

export const PLANS = {
  group_monthly: {
    name: "Group Classes",
    priceId: process.env.STRIPE_PRICE_GROUP_MONTHLY!,
    amount: 4900, // AUD cents
    sessions: null,
  },
  one_on_one_starter: {
    name: "1-on-1 Starter",
    priceId: process.env.STRIPE_PRICE_1ON1_STARTER!,
    amount: 9900,
    sessions: 4,
  },
  one_on_one_regular: {
    name: "1-on-1 Regular",
    priceId: process.env.STRIPE_PRICE_1ON1_REGULAR!,
    amount: 17900,
    sessions: 8,
  },
} as const;

export type PlanKey = keyof typeof PLANS;
