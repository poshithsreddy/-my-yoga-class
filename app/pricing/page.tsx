import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Pricing from "@/components/sections/Pricing";
import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing – My Yoga Class | AUD Session Packs for Australia",
  description: "Simple AUD pricing for live 1-on-1 yoga on Zoom. First class free, then single sessions or bundles from $22/session. No lock-in, 30-day guarantee.",
};

const faqs = [
  {
    q: "How does the free first class work?",
    a: "Book your first 60-minute 1-on-1 session at zero cost — no credit card required. A real teacher joins you live on Zoom and tailors the session to your goals.",
  },
  {
    q: "What is a session pack?",
    a: "Instead of a monthly subscription, you buy a bundle of sessions upfront and use them at your own pace within the validity window (6–14 weeks depending on the pack). No auto-renewals, ever.",
  },
  {
    q: "What payment methods are accepted?",
    a: "We accept PayPal balance, all major credit/debit cards (Visa, Mastercard, Amex), and bank transfer — all processed securely via PayPal. All prices are in AUD.",
  },
  {
    q: "Is there a lock-in contract?",
    a: "No lock-in at all. Session packs are one-off purchases. We also offer a 30-day satisfaction guarantee — if you're not happy, contact us for a refund.",
  },
  {
    q: "What happens to unused sessions?",
    a: "Sessions are valid for the number of weeks stated on your pack (e.g. 10 weeks for the Flow Pack). We recommend booking regularly to get the most value.",
  },
  {
    q: "How are classes delivered?",
    a: "All sessions are 60 minutes, live 1-on-1 via Zoom. You'll receive a Zoom link by email before each session. Works on any device.",
  },
  {
    q: "Can I upgrade my pack later?",
    a: "Yes. If you start with a Single Session, you can purchase any bundle pack afterwards. Your remaining single sessions stay active.",
  },
];

export default function PricingPage() {
  return (
    <>
      <Header />
      <main>
        <div className="bg-gradient-to-b from-purple-50 to-white py-16">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Affordable Yoga for Every Australian
            </h1>
            <p className="text-lg text-gray-500">
              All prices in AUD. Start free, no credit card needed. Cancel anytime.
            </p>
          </div>
        </div>

        <Pricing />

        {/* What's included */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Every Plan Includes</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Live 60-min sessions via Zoom",
                "AEST-friendly scheduling",
                "Certified, vetted teachers",
                "All experience levels welcome",
                "Email recap & practice notes",
                "Mobile & desktop friendly",
                "No lock-in, no auto-renewal",
                "30-day satisfaction guarantee",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <Check size={18} className="text-green-500 shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-10 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
