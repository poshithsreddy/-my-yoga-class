import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Pricing from "@/components/sections/Pricing";
import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing – My Yoga Class | AUD Plans for Australia",
  description: "Simple AUD pricing for live online yoga. Group classes from $49/month. 1-on-1 sessions from $99/month. Free first class, cancel anytime.",
};

const faqs = [
  {
    q: "How does the free trial work?",
    a: "Book any group class or a 1-on-1 intro session at no cost — no credit card required. After your trial, choose a plan if you'd like to continue.",
  },
  {
    q: "Can I switch plans?",
    a: "Yes, upgrade or downgrade anytime from your dashboard. Changes take effect on your next billing cycle.",
  },
  {
    q: "What payment methods are accepted?",
    a: "We accept all major credit and debit cards (Visa, Mastercard, Amex) and PayPal through Stripe. All prices are in AUD.",
  },
  {
    q: "Is there a lock-in contract?",
    a: "Never. Cancel anytime from your dashboard — no questions asked. We offer a 30-day money-back guarantee.",
  },
  {
    q: "What happens to unused 1-on-1 sessions?",
    a: "Unused sessions roll over for up to 30 days. After that they expire, but you can always pause your plan instead.",
  },
  {
    q: "How are classes delivered?",
    a: "All classes are live via Google Meet. You'll receive a link by email before each session. Works on any device — no downloads needed.",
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
                "Live classes via Google Meet",
                "AEST-friendly scheduling",
                "Certified, vetted teachers",
                "All experience levels welcome",
                "Class notes & resources",
                "Mobile & desktop friendly",
                "Cancel or pause anytime",
                "30-day money-back guarantee",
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
