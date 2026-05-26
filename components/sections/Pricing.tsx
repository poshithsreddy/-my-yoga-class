"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, Zap } from "lucide-react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

const packs = [
  {
    key: "single" as const,
    name: "Single Session",
    tagline: "Pay As You Go",
    price: 35,
    sessions: 1,
    perSession: 35,
    saving: null as null | number,
    validWeeks: null as null | number,
    featured: false,
    badge: null as null | string,
    color: "border-gray-200",
    includes: [
      "1 × 60-min live Zoom session",
      "Pre-session intake form",
      "Email recap + practice notes",
      "Book any available time slot",
      "Upgrade to a bundle anytime",
    ],
  },
  {
    key: "spark" as const,
    name: "Spark Pack",
    tagline: "Starter Bundle",
    price: 120,
    sessions: 4,
    perSession: 30,
    saving: 14,
    validWeeks: 6,
    featured: false,
    badge: "Save 14%",
    color: "border-gray-200",
    includes: [
      "4 × 60-min live Zoom sessions",
      "Pre-session intake form",
      "Email recaps after every session",
      "Flexible reschedule (48hr notice)",
      "Valid for 6 weeks",
    ],
  },
  {
    key: "flow" as const,
    name: "Flow Pack",
    tagline: "Most Popular ⭐",
    price: 200,
    sessions: 8,
    perSession: 25,
    saving: 29,
    validWeeks: 10,
    featured: true,
    badge: "Save 29%",
    color: "border-purple-500",
    includes: [
      "8 × 60-min live Zoom sessions",
      "Personalised 8-week program",
      "WhatsApp support between sessions",
      "Progress check-in at session 4",
      "Session recording on request",
      "Valid for 10 weeks",
    ],
  },
  {
    key: "transform" as const,
    name: "Transform Pack",
    tagline: "Best Value",
    price: 264,
    sessions: 12,
    perSession: 22,
    saving: 37,
    validWeeks: 14,
    featured: false,
    badge: "Save 37%",
    color: "border-gray-200",
    includes: [
      "12 × 60-min live Zoom sessions",
      "Full wellness assessment call",
      "Custom PDF pose guide + program",
      "Unlimited messaging support",
      "1 free reschedule included",
      "$20 referral credit per friend",
      "Valid for 14 weeks",
    ],
  },
];

export default function Pricing() {
  const [openPack, setOpenPack]   = useState<string | null>(null);
  const [errorMsg, setErrorMsg]   = useState<string | null>(null);
  const [success,  setSuccess]    = useState<string | null>(null);

  const handlePackClick = (key: string) => {
    setErrorMsg(null);
    setOpenPack(openPack === key ? null : key);
  };

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Heading ──────────────────────────────────────────── */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Simple, Honest Pricing
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            All prices in AUD. No hidden fees. Pay once, use your sessions at your own pace.
          </p>
        </div>

        {/* ── FREE class — conversion hero ─────────────────────── */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 sm:p-10 mb-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_70%_50%,white,transparent)]" />
          <div className="relative">
            <span className="inline-block bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
              Best place to start
            </span>
            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Your First Class is FREE 🎉
            </h3>
            <p className="text-purple-200 text-lg mb-6 max-w-lg mx-auto">
              No credit card. No commitment. Just 60 minutes of live, personalised yoga on Zoom — on us.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-full text-lg transition-colors shadow-xl"
              >
                Book My Free Class →
              </Link>
              <Link
                href="/teachers"
                className="inline-flex items-center justify-center bg-white/15 hover:bg-white/25 text-white font-semibold px-8 py-4 rounded-full text-lg transition-colors border border-white/30"
              >
                Browse Teachers
              </Link>
            </div>
            <p className="mt-4 text-purple-300 text-sm">
              ✓ No card required &nbsp;·&nbsp; ✓ Real teacher, live on Zoom &nbsp;·&nbsp; ✓ Cancel or continue — your choice
            </p>
          </div>
        </div>

        {/* ── Paid packs ───────────────────────────────────────── */}
        <p className="text-center text-gray-400 text-sm mb-6 uppercase tracking-wider font-medium">
          — Ready to commit? Pick a pack —
        </p>

        {/* Global error / success */}
        {errorMsg && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 rounded-xl px-5 py-3 text-sm flex items-center justify-between">
            <span>⚠️ {errorMsg}</span>
            <button onClick={() => setErrorMsg(null)} className="text-red-400 hover:text-red-600 text-xl">×</button>
          </div>
        )}
        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 rounded-xl px-5 py-3 text-sm text-center font-semibold">
            🎉 {success}
          </div>
        )}

        <PayPalScriptProvider
          options={{
            clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID!,
            currency: "AUD",
            intent: "capture",
          }}
        >
          <div className="grid sm:grid-cols-2 gap-6">
            {packs.map((pack) => (
              <div
                key={pack.key}
                className={`bg-white rounded-2xl border-2 ${pack.color} flex flex-col ${
                  pack.featured ? "shadow-2xl shadow-purple-100 ring-2 ring-purple-500 ring-offset-2" : "shadow-sm"
                }`}
              >
                <div className="p-6 flex-1">
                  {/* Header row */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">{pack.tagline}</p>
                      <h3 className="text-xl font-bold text-gray-900">{pack.name}</h3>
                    </div>
                    {pack.badge && (
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                        pack.featured ? "bg-purple-600 text-white" : "bg-green-100 text-green-700"
                      }`}>
                        {pack.badge}
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-sm text-gray-400">AUD</span>
                    <span className="text-4xl font-bold text-gray-900">${pack.price}</span>
                    {pack.sessions > 1 && (
                      <span className="text-gray-400 text-sm">total</span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm mb-5">
                    ${pack.perSession}/session
                    {pack.sessions > 1 && ` · ${pack.sessions} sessions`}
                    {pack.validWeeks && ` · ${pack.validWeeks} weeks`}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {pack.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-green-500 mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA area */}
                <div className="p-6 pt-0">
                  {/* Primary button */}
                  <button
                    onClick={() => handlePackClick(pack.key)}
                    className={`w-full font-bold py-3.5 rounded-xl transition-colors mb-3 flex items-center justify-center gap-2 ${
                      pack.featured
                        ? "bg-purple-600 hover:bg-purple-700 text-white"
                        : "bg-gray-900 hover:bg-gray-800 text-white"
                    }`}
                  >
                    <Zap size={16} />
                    {openPack === pack.key ? "Close ↑" : `Get ${pack.name}`}
                  </button>

                  {/* Inline PayPal checkout — expands on button click */}
                  {openPack === pack.key && (
                    <div className="border border-blue-100 bg-blue-50 rounded-xl p-4 animate-in fade-in slide-in-from-top-2">
                      <p className="text-xs text-center text-gray-500 mb-3 font-medium">
                        Secure checkout via PayPal — pay with PayPal balance, card, or bank
                      </p>
                      <PayPalButtons
                        style={{ layout: "vertical", shape: "rect", color: "gold", label: "pay" }}
                        createOrder={async () => {
                          const res = await fetch("/api/paypal/create-order", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ pack: pack.key }),
                          });
                          const data = await res.json();
                          if (!res.ok) throw new Error(data.error ?? "Order creation failed");
                          return data.id;
                        }}
                        onApprove={async (data) => {
                          const res = await fetch("/api/paypal/capture-order", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ orderID: data.orderID, pack: pack.key }),
                          });
                          const result = await res.json();
                          if (!res.ok) {
                            setErrorMsg(result.error ?? "Payment failed. Please contact support.");
                            return;
                          }
                          setSuccess(`Payment confirmed! Your ${pack.name} (${result.sessions} sessions) is ready. Redirecting…`);
                          setTimeout(() => { window.location.href = "/dashboard/student?checkout=success"; }, 2000);
                        }}
                        onError={() => setErrorMsg("PayPal checkout failed. Please try again or contact support.")}
                        onCancel={() => setOpenPack(null)}
                      />
                      <p className="text-center mt-2">
                        <img
                          src="https://www.paypalobjects.com/webstatic/mktg/Logo/pp-logo-100px.png"
                          alt="PayPal"
                          className="h-5 mx-auto opacity-60"
                        />
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </PayPalScriptProvider>

        <p className="text-center mt-8 text-sm text-gray-400">
          🔒 All payments processed securely via PayPal &nbsp;·&nbsp; 30-day satisfaction guarantee &nbsp;·&nbsp; No lock-in
        </p>
      </div>
    </section>
  );
}
