"use client";
import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, handler: (response: { error: { description: string } }) => void) => void;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayResponse) => void;
  modal?: { ondismiss?: () => void };
  prefill?: { email?: string };
  theme?: { color?: string };
}

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

const plans = [
  {
    key: "group_monthly" as const,
    name: "Group Classes",
    price: 49,
    period: "/month",
    description: "Perfect for building a consistent practice with a supportive community.",
    cta: "Start Free Trial",
    featured: false,
    badge: null,
    features: [
      "Unlimited live group classes",
      "50+ classes per week",
      "All yoga styles & levels",
      "Access via Google Meet",
      "Class recordings (48h access)",
      "Community forum access",
      "Cancel anytime",
    ],
  },
  {
    key: "one_on_one_starter" as const,
    name: "1-on-1 Starter",
    price: 99,
    period: "/month",
    description: "Personalised attention with 4 dedicated private sessions per month.",
    cta: "Start Free Trial",
    featured: true,
    badge: "Most Popular",
    features: [
      "4 private 1-on-1 sessions",
      "Dedicated personal teacher",
      "Custom practice plan",
      "Unlimited group classes included",
      "Direct WhatsApp support",
      "Session recordings",
      "Cancel anytime",
    ],
  },
  {
    key: "one_on_one_regular" as const,
    name: "1-on-1 Regular",
    price: 179,
    period: "/month",
    description: "Deep transformation with 8 private sessions and full teacher access.",
    cta: "Start Free Trial",
    featured: false,
    badge: "Best Value",
    features: [
      "8 private 1-on-1 sessions",
      "Priority teacher matching",
      "Fully customised curriculum",
      "Unlimited group classes included",
      "24/7 teacher messaging",
      "Progress tracking dashboard",
      "Cancel anytime",
    ],
  },
];

export default function Pricing() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [errorMsg,    setErrorMsg]    = useState<string | null>(null);

  const handleSubscribe = async (planKey: string, planName: string) => {
    setLoadingPlan(planKey);
    setErrorMsg(null);

    try {
      // ── Step 1: Create order on server ──────────────────────────────────────
      const res = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planKey }),
      });

      if (res.status === 401) {
        // Not logged in — send to signup
        window.location.href = `/signup?plan=${planKey}`;
        return;
      }

      if (!res.ok) {
        const { error } = await res.json();
        setErrorMsg(error ?? "Could not create order. Please try again.");
        return;
      }

      const { orderId, amount, currency } = await res.json();

      // ── Step 2: Open Razorpay checkout modal ────────────────────────────────
      const rzp = new window.Razorpay({
        key:         process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        amount,
        currency,
        name:        "My Yoga Class",
        description: planName,
        order_id:    orderId,

        // ── Step 3: Payment success handler ──────────────────────────────────
        handler: async (response: RazorpayResponse) => {
          const verifyRes = await fetch("/api/razorpay/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...response, plan: planKey }),
          });

          if (!verifyRes.ok) {
            setErrorMsg("Payment received but verification failed. Please contact support.");
            return;
          }

          window.location.href = "/dashboard/student?checkout=success";
        },

        // User closed the modal without paying
        modal: {
          ondismiss: () => {
            setLoadingPlan(null);
          },
        },

        theme: { color: "#7c3aed" },
      });

      // Listen for payment failure inside the modal
      rzp.on("payment.failed", (response: { error: { description: string } }) => {
        setErrorMsg(`Payment failed: ${response.error.description}`);
        setLoadingPlan(null);
      });

      rzp.open();
    } catch (err) {
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      // Only clear loading here if modal was NOT opened
      // (if modal opened, ondismiss / handler clears it)
      setLoadingPlan(null);
    }
  };

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            All prices in AUD. Start with a free class — no credit card required. Cancel anytime.
          </p>
        </div>

        {/* Payment error banner */}
        {errorMsg && (
          <div className="mb-8 bg-red-50 border border-red-200 text-red-700 rounded-xl px-5 py-4 text-sm flex items-start gap-3">
            <span className="text-red-500 mt-0.5">⚠️</span>
            <div>
              <p className="font-semibold">Payment Error</p>
              <p>{errorMsg}</p>
            </div>
            <button onClick={() => setErrorMsg(null)} className="ml-auto text-red-400 hover:text-red-600 text-lg leading-none">×</button>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-2xl border-2 ${
                plan.featured ? "border-purple-500" : "border-gray-200"
              } p-8 flex flex-col ${
                plan.featured ? "shadow-2xl shadow-purple-100 scale-105" : "shadow-sm"
              }`}
            >
              {plan.badge && (
                <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-sm font-bold ${
                  plan.featured ? "bg-purple-600 text-white" : "bg-orange-500 text-white"
                }`}>
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-sm text-gray-400">AUD</span>
                  <span className="text-5xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check size={16} className="text-green-500 mt-0.5 shrink-0" />
                    <span className="text-gray-600 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Free trial always goes to signup */}
              <Link
                href={`/signup?plan=${plan.key}`}
                className={`block w-full text-center font-bold py-3.5 rounded-xl transition-colors mb-2 ${
                  plan.featured
                    ? "bg-orange-500 hover:bg-orange-600 text-white"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-800"
                }`}
              >
                {plan.cta}
              </Link>

              <button
                onClick={() => handleSubscribe(plan.key, plan.name)}
                disabled={loadingPlan === plan.key}
                className={`w-full font-semibold py-3 rounded-xl transition-colors text-sm disabled:opacity-60 ${
                  plan.featured
                    ? "bg-purple-600 hover:bg-purple-700 text-white"
                    : "bg-gray-900 hover:bg-gray-800 text-white"
                }`}
              >
                {loadingPlan === plan.key ? "Loading..." : `Subscribe – AUD $${plan.price}/mo`}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center mt-8 text-sm text-gray-400">
          🔒 Payments processed by Razorpay &nbsp;·&nbsp; 30-day money-back guarantee &nbsp;·&nbsp; No lock-in contracts
        </p>
      </div>
    </section>
  );
}
